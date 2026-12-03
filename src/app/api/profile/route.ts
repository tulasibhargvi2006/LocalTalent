import { NextResponse } from 'next/server';
import { db } from '@/db';
import { profiles, portfolioImages, users, reviews } from '@/db/schema';
import { embed } from '@/lib/ai';
import { getSession } from '@/lib/auth';
import { eq } from 'drizzle-orm';

export async function POST(req: Request) {
  const session = await getSession();
  if (!session?.userId) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });

  try {
    const body = await req.json();
    const { name, category, bio, city, lat, lng, images, age, gender, phone, experienceYears } = body;

    // 1. Update the User's Name (in the users table)
    if (name) {
      await db.update(users).set({ name }).where(eq(users.id, session.userId));
    }

    // 2. Create the embedding for matching
    const embedding = await embed(`${category}. ${bio}`);

    // 3. Save the profile
    const [saved] = await db
      .insert(profiles)
      .values({
        userId: session.userId,
        bio, category, skills: [category], city, lat, lng, embedding,
        age, gender, phone, experienceYears,
      })
      .onConflictDoUpdate({
        target: profiles.userId,
        set: {
          bio, category, skills: [category], city, lat, lng, embedding,
          age, gender, phone, experienceYears,
        },
      })
      .returning();

    // 4. Save any new images
    if (images && images.length > 0) {
      const imageValues = images.map((url: string) => ({
        profileId: saved.id,
        url: url,
      }));
      await db.insert(portfolioImages).values(imageValues);
    }

    return NextResponse.json(saved);
  } catch (error: any) {
    console.error("Profile creation error:", error);
    return NextResponse.json({ error: error.message || 'Failed to create profile' }, { status: 500 });
  }
}

export async function GET() {
  const session = await getSession();
  if (!session?.userId) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  
  // 1. Get profile
  const [p] = await db.select().from(profiles).where(eq(profiles.userId, session.userId));
  if (!p) return NextResponse.json(null);

  // 2. Get user details (for the name)
  const [u] = await db.select().from(users).where(eq(users.id, session.userId));

  // 3. Get images
  const imgs = await db.select().from(portfolioImages).where(eq(portfolioImages.profileId, p.id));
  
  // 4. Get reviews for this worker
  const workerReviews = await db.select().from(reviews).where(eq(reviews.profileId, p.id));

  return NextResponse.json({ 
    ...p, 
    name: u.name, 
    images: imgs, 
    reviews: workerReviews 
  });
}