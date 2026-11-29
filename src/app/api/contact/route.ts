import { NextRequest, NextResponse } from 'next/server';
import { getDatabase, saveDatabase } from '@/lib/db';
import { ContactInquiry } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, subject, category, message, honeypot } = body;

    // Honeypot spam prevention
    if (honeypot) {
      return NextResponse.json({ error: 'Spam submission detected' }, { status: 400 });
    }

    if (!name?.trim() || !email?.trim() || !subject?.trim() || !message?.trim()) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Please provide a valid email address' }, { status: 400 });
    }

    const db = getDatabase();

    const newInquiry: ContactInquiry = {
      id: `inq-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      category: category || 'General Inquiry',
      message: message.trim(),
      createdAt: new Date().toISOString(),
      isRead: false,
    };

    db.inquiries.unshift(newInquiry);
    saveDatabase(db);

    return NextResponse.json({
      success: true,
      message: 'Thank you for reaching out. Your message has been received.',
    });
  } catch (error) {
    console.error('Error handling contact submission:', error);
    return NextResponse.json({ error: 'Failed to process inquiry' }, { status: 500 });
  }
}
