import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const token = searchParams.get('token');

    if (!token) {
      return NextResponse.redirect(new URL('/login?error=missing-token', request.url));
    }

    // Get tokens from global store
    const magicTokens = (global as any).magicTokens;
    const tokenData = magicTokens?.get(token);

    if (!tokenData) {
      return NextResponse.redirect(new URL('/login?error=invalid-token', request.url));
    }

    if (tokenData.expires < Date.now()) {
      magicTokens?.delete(token);
      return NextResponse.redirect(new URL('/login?error=expired', request.url));
    }

    // Create JWT
    const authToken = jwt.sign(
      {
        userId: `magic-user-${Date.now()}`,
        email: tokenData.email,
        plan: 'free'
      },
      process.env.JWT_SECRET || 'clean-secret',
      { expiresIn: '7d' }
    );

    // Clean up token
    magicTokens?.delete(token);

    // Redirect to dashboard
    const response = NextResponse.redirect(new URL('/dashboard', request.url));

    response.cookies.set('auth-token', authToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7
    });

    return response;

  } catch (error) {
    return NextResponse.redirect(new URL('/login?error=failed', request.url));
  }
}