import { NextRequest, NextResponse } from 'next/server';
import { getDatabase, saveDatabase } from '@/lib/db';
import { getCurrentAdminUser } from '@/lib/auth';
import { CommentItem } from '@/lib/types';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const postId = searchParams.get('postId');

  const db = getDatabase();

  if (postId) {
    // Public view: only approved comments
    const approved = db.comments.filter(c => c.postId === postId && c.status === 'approved');
    return NextResponse.json({ success: true, comments: approved });
  }

  // Admin view: all comments (requires login)
  const user = await getCurrentAdminUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  return NextResponse.json({ success: true, comments: db.comments });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { postId, postTitle, authorName, authorEmail, content, honeypot } = body;

    // Honeypot anti-spam verification
    if (honeypot) {
      return NextResponse.json({ error: 'Spam detected' }, { status: 400 });
    }

    if (!postId || !authorName?.trim() || !authorEmail?.trim() || !content?.trim()) {
      return NextResponse.json({ error: 'Please provide all required fields' }, { status: 400 });
    }

    // Basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(authorEmail)) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 });
    }

    if (content.trim().length < 5 || content.trim().length > 2000) {
      return NextResponse.json({ error: 'Comment must be between 5 and 2000 characters' }, { status: 400 });
    }

    const db = getDatabase();

    const newComment: CommentItem = {
      id: `comm-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      postId,
      postTitle: postTitle || 'Article',
      authorName: authorName.trim(),
      authorEmail: authorEmail.trim(),
      content: content.trim(),
      status: 'pending', // Requires admin moderation
      createdAt: new Date().toISOString(),
    };

    db.comments.unshift(newComment);
    saveDatabase(db);

    return NextResponse.json({
      success: true,
      message: 'Your comment has been submitted and will appear upon moderation review.',
      comment: newComment,
    });
  } catch (error) {
    console.error('Error submitting comment:', error);
    return NextResponse.json({ error: 'Failed to submit comment' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const user = await getCurrentAdminUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { commentId, status, adminReply } = body;

    if (!commentId) {
      return NextResponse.json({ error: 'Comment ID is required' }, { status: 400 });
    }

    const db = getDatabase();
    const commentIndex = db.comments.findIndex(c => c.id === commentId);

    if (commentIndex === -1) {
      return NextResponse.json({ error: 'Comment not found' }, { status: 404 });
    }

    if (status) {
      db.comments[commentIndex].status = status;
    }
    if (adminReply !== undefined) {
      db.comments[commentIndex].adminReply = adminReply;
    }

    saveDatabase(db);

    return NextResponse.json({
      success: true,
      message: 'Comment updated successfully',
      comment: db.comments[commentIndex],
    });
  } catch (error) {
    console.error('Error updating comment:', error);
    return NextResponse.json({ error: 'Failed to update comment' }, { status: 500 });
  }
}
