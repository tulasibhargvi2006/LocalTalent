import { NextResponse } from 'next/server';
import { db } from '@/db';
import { reviews, profiles } from '@/db/schema';
import { eq } from 'drizzle-orm';

export async function POST(req: Request) {
  try {
    const { profileId, reviewerName, rating, comment } = await req.json();

    // 1. Insert the new review
    await db.insert(reviews).values({
      profileId,
      reviewerName,
      rating: parseInt(rating),
      comment,
    });

    // 2. Fetch all reviews for this profile to calculate the new average
    const allReviews = await db.select().from(reviews).where(eq(reviews.profileId, profileId));
    const totalRating = allReviews.reduce((acc, r) => acc + r.rating, 0);
    const newAverage = totalRating / allReviews.length;

    // 3. Update the worker's profile with the new average and count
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