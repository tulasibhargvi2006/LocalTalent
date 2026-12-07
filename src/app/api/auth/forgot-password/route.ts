// src/app/api/auth/forgot-password/route.ts
import { NextResponse } from 'next/server';
import { db } from '@/db';
import { users, passwordResetTokens } from '@/db/schema';
import { eq } from 'drizzle-orm';
import crypto from 'crypto';
import { sendPasswordResetEmail } from '@/lib/email';

export async function POST(req: Request) {
  const { email } = await req.json();
  const [user] = await db.select().from(users).where(eq(users.email, email));

  // Always return a success message to prevent email enumeration attacks
  if (!user) {
    return NextResponse.json({ message: 'If an account exists, a reset link has been sent.' });
  }

  const token = crypto.randomBytes(32).toString('hex');
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60); // 1 hour from now

  await db.insert(passwordResetTokens).values({ userId: user.id, token, expiresAt });
  await sendPasswordResetEmail(user.email, token);

  return NextResponse.json({ message: 'If an account exists, a reset link has been sent.' });
}