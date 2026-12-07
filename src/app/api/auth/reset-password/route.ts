// src/app/api/auth/reset-password/route.ts
import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { db } from '@/db';
import { users, passwordResetTokens } from '@/db/schema';
import { eq } from 'drizzle-orm';

export async function POST(req: Request) {
  const { token, newPassword } = await req.json();

  if (!token || !newPassword) {
    return NextResponse.json({ error: 'Missing token or password' }, { status: 400 });
  }

  const [record] = await db.select().from(passwordResetTokens).where(eq(passwordResetTokens.token, token));

  if (!record || record.expiresAt < new Date()) {
    return NextResponse.json({ error: 'Invalid or expired reset token' }, { status: 400 });
  }

  const passwordHash = await bcrypt.hash(newPassword, 10);
  await db.update(users).set({ passwordHash }).where(eq(users.id, record.userId));
  await db.delete(passwordResetTokens).where(eq(passwordResetTokens.id, record.id));

  return NextResponse.json({ success: true });
}