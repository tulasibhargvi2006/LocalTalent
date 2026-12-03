import { NextResponse } from 'next/server';
import { db } from '@/db';
import { jobRequests, profiles, users } from '@/db/schema';
import { getSession } from '@/lib/auth';
import { eq, sql } from 'drizzle-orm';

export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session?.userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { providerId, title, description, budget } = await req.json();

    const [newRequest] = await db.insert(jobRequests).values({
      requesterId: session.userId,
      providerId,
      title,
      description,
      budget: budget ? parseInt(budget) : null,
    }).returning();

    return NextResponse.json(newRequest);
  } catch (error: any) {
    return NextResponse.json({ error: 'Failed to send request' }, { status: 500 });
  }
}

export async function GET() {
  const session = await getSession();
  if (!session?.userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  // 1. Sent Requests: Requester sees Worker's details
  const mySentRequests = await db
    .select({
      request: jobRequests,
      workerName: users.name,
      workerEmail: users.email,
      // Check both user table and profile table for worker phone
      workerPhone: sql<string>`COALESCE(${profiles.phone}, ${users.phone})`,
      workerCity: profiles.city,
    })
    .from(jobRequests)
    .innerJoin(profiles, eq(jobRequests.providerId, profiles.id))
    .innerJoin(users, eq(profiles.userId, users.id))
    .where(eq(jobRequests.requesterId, session.userId));

  // 2. Received Requests: Worker sees Requester's details
  const [myProfile] = await db.select().from(profiles).where(eq(profiles.userId, session.userId));
  
  let receivedRequests: any[] = [];
  if (myProfile) {
    receivedRequests = await db
      .select({
        request: jobRequests,
        requesterName: users.name,
        requesterEmail: users.email,
        // Check both user table and profile table for requester phone
        requesterPhone: sql<string>`COALESCE(${users.phone}, ${profiles.phone})`,
      })
      .from(jobRequests)
      .innerJoin(users, eq(jobRequests.requesterId, users.id))
      // Left join the profile table to see if they have a phone number saved there
      .leftJoin(profiles, eq(users.id, profiles.userId))
      .where(eq(jobRequests.providerId, myProfile.id));
  }

  return NextResponse.json({ sent: mySentRequests, received: receivedRequests });
}