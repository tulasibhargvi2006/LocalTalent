import { NextResponse } from 'next/server';
import { db } from '@/db';
import { jobRequests } from '@/db/schema';
import { getSession } from '@/lib/auth';
import { eq } from 'drizzle-orm';

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getSession();
    if (!session?.userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const resolvedParams = await params;
    const requestId = resolvedParams.id;
    const { status } = await req.json(); // 'accepted' or 'declined'

    await db.update(jobRequests)
      .set({ status })
      .where(eq(jobRequests.id, requestId));

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: 'Failed to update request' }, { status: 500 });
  }
}