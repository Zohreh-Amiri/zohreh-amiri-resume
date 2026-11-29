import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { getCurrentAdminUser } from '@/lib/auth';
import { getDatabase, saveDatabase } from '@/lib/db';
import { MediaItem } from '@/lib/types';

const UPLOAD_DIR = path.join(process.cwd(), 'public', 'uploads');
const IS_SERVERLESS_RO = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentAdminUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized: Admin login required' }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get('file') as File | null;
    const title = (formData.get('title') as string) || '';
    const altText = (formData.get('altText') as string) || '';
    const caption = (formData.get('caption') as string) || '';
    const album = (formData.get('album') as string) || 'General';

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    // Determine category from MIME
    let category: MediaItem['category'] = 'Document';
    if (file.type.startsWith('image/')) category = 'Image';
    else if (file.type.startsWith('video/')) category = 'Video';
    else if (file.type.includes('presentation') || file.type.includes('powerpoint')) category = 'Presentation';

    // Generate safe unique filename
    const ext = path.extname(file.name) || '';
    const baseName = path.basename(file.name, ext).replace(/[^a-zA-Z0-9_-]/g, '_');
    const safeFilename = `${Date.now()}_${baseName}${ext}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    let publicUrl = `/uploads/${safeFilename}`;
    let storedLocally = false;

    if (!IS_SERVERLESS_RO) {
      try {
        if (!fs.existsSync(UPLOAD_DIR)) {
          fs.mkdirSync(UPLOAD_DIR, { recursive: true });
        }
        const destinationPath = path.join(UPLOAD_DIR, safeFilename);
        fs.writeFileSync(destinationPath, buffer);
        storedLocally = true;
      } catch (fsErr: any) {
        if (fsErr?.code !== 'EROFS' && fsErr?.code !== 'EACCES') {
          throw fsErr;
        }
      }
    }

    if (!storedLocally) {
      // On read-only serverless filesystems without cloud object storage, support inline data URIs for small images (<= 2 MB)
      if (category === 'Image' && file.size <= 2 * 1024 * 1024) {
        const mime = file.type || 'image/png';
        publicUrl = `data:${mime};base64,${buffer.toString('base64')}`;
      } else {
        return NextResponse.json(
          {
            error:
              'Serverless filesystem is read-only. Upload files <= 2MB images or configure external storage (e.g. Vercel Blob) for large assets.',
          },
          { status: 507 }
        );
      }
    }

    const mediaRecord: MediaItem = {
      id: `med-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      filename: safeFilename,
      originalName: file.name,
      mimeType: file.type,
      sizeBytes: file.size,
      url: publicUrl,
      title: title || file.name,
      altText: altText || title || file.name,
      caption: caption || undefined,
      category,
      album,
      createdAt: new Date().toISOString(),
    };

    const db = getDatabase();
    db.media.unshift(mediaRecord);
    saveDatabase(db);

    return NextResponse.json({
      success: true,
      media: mediaRecord,
      message: storedLocally
        ? 'File uploaded successfully to persistent storage'
        : 'Image processed and registered successfully',
    });
  } catch (error) {
    console.error('Error during upload:', error);
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
  }
}
