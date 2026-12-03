import { NextResponse } from 'next/server';
import { db } from '@/db';
import { reports } from '@/db/schema';
import { getSession } from '@/lib/auth';

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Login required to report' }, { status: 401 });

  const { profileId, reason } = await req.json();
  await db.insert(reports).values({
    reporterId: session.userId,
    reportedProfileId: profileId,
    reason,
  });

  return NextResponse.json({ success: true });
}