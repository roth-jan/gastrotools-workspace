import { NextRequest, NextResponse } from 'next/server';
import { randomBytes } from 'crypto';
import { sendMagicLinkEmail } from '@/lib/email-service';

// Global token store (production should use Redis)
const magicTokens = new Map<string, { email: string, expires: number }>();

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    if (!email?.includes('@')) {
      return NextResponse.json({ error: 'Gültige E-Mail erforderlich' }, { status: 400 });
    }

    // Generate secure token
    const token = randomBytes(32).toString('hex');
    const expires = Date.now() + (15 * 60 * 1000); // 15 minutes

    // Store token
    magicTokens.set(token, { email, expires });

    // Clean expired tokens
    for (const [t, data] of magicTokens.entries()) {
      if (data.expires < Date.now()) magicTokens.delete(t);
    }

    // Create magic link
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
    const magicLink = `${baseUrl}/api/auth/magic-link/verify?token=${token}`;

    // Send email
    const result = await sendMagicLinkEmail(email, magicLink);

    if (result.success) {
      return NextResponse.json({
        success: true,
        message: 'Magic Link gesendet!',
        ...(process.env.NODE_ENV !== 'production' && { demoLink: magicLink })
      });
    } else {
      return NextResponse.json({ error: 'E-Mail-Versand fehlgeschlagen' }, { status: 500 });
    }

  } catch (error) {
    return NextResponse.json({ error: 'Server-Fehler' }, { status: 500 });
  }
}

// Make tokens globally accessible
(global as any).magicTokens = magicTokens;