import { NextResponse } from 'next/server';
import { db } from '@/db';
import { reviews, profiles, jobRequests } from '@/db/schema';
import { getSession } from '@/lib/auth';
import { eq, and } from 'drizzle-orm';

export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session?.userId) return NextResponse.json({ error: 'You must be logged in to review.' }, { status: 401 });

    const { profileId, reviewerName, rating, comment } = await req.json();

    // 1. SECURITY CHECK: Did this user actually complete a job with this worker?
    const completedJobs = await db.select().from(jobRequests).where(
      and(
        eq(jobRequests.requesterId, session.userId),
        eq(jobRequests.providerId, profileId),
        eq(jobRequests.status, 'completed')
      )
    );

    if (completedJobs.length === 0) {
      return NextResponse.json({ error: 'You can only review workers you have hired and completed a job with.' }, { status: 403 });
    }

    // 2. Insert the new review
    await db.insert(reviews).values({
      profileId,
      reviewerName,
      rating: parseInt(rating),
      comment,
    });

    // 3. Fetch all reviews to calculate the new average
    const allReviews = await db.select().from(reviews).where(eq(reviews.profileId, profileId));
    const totalRating = allReviews.reduce((acc, r) => acc + r.rating, 0);
    const newAverage = totalRating / allReviews.length;

    // 4. Update the worker's profile
    await db.update(profiles)
      .set({ 
        avgRating: newAverage, 
        ratingCount: allReviews.length 
      })
      .where(eq(profiles.id, profileId));

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Review error:", error);
    return NextResponse.json({ error: 'Failed to submit review' }, { status: 500 });
  }
}