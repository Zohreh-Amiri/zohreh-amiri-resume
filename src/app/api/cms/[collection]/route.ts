import { NextRequest, NextResponse } from 'next/server';
import { getDatabase, saveDatabase } from '@/lib/db';
import { getCurrentAdminUser } from '@/lib/auth';
import { DatabaseSchema } from '@/lib/types';

export async function GET(
  req: NextRequest,
  { params }: { params: { collection: string } }
) {
  try {
    const { collection } = params;
    const db = getDatabase();

    // Check if the requested collection key exists in the database
    if (!(collection in db)) {
      return NextResponse.json({ error: `Collection ${collection} not found` }, { status: 404 });
    }

    const key = collection as keyof DatabaseSchema;

    // Inquiries and AdminUsers are private
    if (key === 'inquiries' || key === 'adminUsers') {
      const user = await getCurrentAdminUser();
      if (!user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
    }

    return NextResponse.json({ success: true, data: db[key] });
  } catch (error) {
    console.error(`Error reading collection ${params.collection}:`, error);
    return NextResponse.json({ error: 'Failed to retrieve collection' }, { status: 500 });
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { collection: string } }
) {
  try {
    const user = await getCurrentAdminUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { collection } = params;
    const db = getDatabase();

    if (!(collection in db)) {
      return NextResponse.json({ error: `Collection ${collection} not found` }, { status: 404 });
    }

    const body = await req.json();
    const key = collection as keyof DatabaseSchema;

    // Role safety: only superadmin can modify admin users or site settings
    if ((key === 'adminUsers' || key === 'siteSettings') && user.role !== 'superadmin') {
      return NextResponse.json({ error: 'Forbidden: Requires superadmin role' }, { status: 403 });
    }

    (db as any)[key] = body;
    saveDatabase(db);

    return NextResponse.json({ success: true, message: `Collection ${collection} updated successfully` });
  } catch (error) {
    console.error(`Error updating collection ${params.collection}:`, error);
    return NextResponse.json({ error: 'Failed to update collection' }, { status: 500 });
  }
}
