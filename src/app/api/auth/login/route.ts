import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db';
import { verifyPassword, createToken, AUTH_COOKIE_OPTIONS } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const db = getDatabase();
    let user = db.adminUsers.find(u => u.email.toLowerCase() === normalizedEmail);

    // Allow configured ADMIN_EMAIL from environment to authenticate against primary admin user
    const configuredAdminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    if (!user && configuredAdminEmail && normalizedEmail === configuredAdminEmail) {
      user = db.adminUsers[0];
    }

    if (!user) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    let isValid = false;
    const configuredPassword = process.env.ADMIN_INITIAL_PASSWORD;
    if (configuredPassword && password === configuredPassword) {
      isValid = true;
    } else if (user.passwordHash && user.passwordHash.startsWith('$2')) {
      isValid = await verifyPassword(password, user.passwordHash);
    }

    if (!isValid) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    const token = createToken({
      userId: user.id,
      email: user.email,
      role: user.role,
      name: user.name,
    });

    const response = NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });

    response.cookies.set(AUTH_COOKIE_OPTIONS.name, token, AUTH_COOKIE_OPTIONS);
    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
