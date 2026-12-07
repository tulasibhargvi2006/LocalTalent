import { NextResponse } from 'next/server';
import { db } from '@/db';
import { emailVerificationTokens, users } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { encode } from 'next-auth/jwt';
import { cookies } from 'next/headers';

// 👇 Tell Next.js this route is dynamic and shouldn't be pre-rendered
export const instant = false;

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const token = searchParams.get('token');

    if (!token) {
      return NextResponse.redirect(new URL('/login?error=InvalidToken', req.url));
    }

    const [record] = await db.select().from(emailVerificationTokens).where(eq(emailVerificationTokens.token, token));
    
    if (!record || record.expiresAt < new Date()) {
      return NextResponse.redirect(new URL('/login?error=TokenExpired', req.url));
    }

    // Token is valid. Get user and delete token.
    const [user] = await db.select().from(users).where(eq(users.id, record.userId));
    
    // Mark user as verified
    await db.update(users).set({ emailVerified: true }).where(eq(users.id, user.id));
    
    await db.delete(emailVerificationTokens).where(eq(emailVerificationTokens.id, record.id));

    // Create a session token manually to log the user in
    const sessionToken = await encode({
      token: { id: user.id, email: user.email, name: user.name },
      secret: process.env.NEXTAUTH_SECRET!,
    });

    const cookieStore = await cookies();
    
    const cookieName = process.env.NODE_ENV === 'production' 
      ? '__Secure-next-auth.session-token' 
      : 'next-auth.session-token';

    cookieStore.set(cookieName, sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 30 * 24 * 60 * 60, // 30 days
    });

    // Redirect to the dashboard
    return NextResponse.redirect(new URL('/profile', req.url));
  } catch (error) {
    console.error("Verification error:", error);
    return NextResponse.redirect(new URL('/login?error=VerificationFailed', req.url));
  }
}