import { NextResponse } from 'next/server';
import { db } from '@/db';
import { profiles, portfolioImages } from '@/db/schema';
import { embed } from '@/lib/ai';
import { getSession } from '@/lib/auth';
import { eq } from 'drizzle-orm';

export async function POST(req: Request) {
  const session = await getSession();
  if (!session?.userId) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });

  try {
    const body = await req.json();
    const { category, bio, city, lat, lng, images } = body;

    // 1. Create the embedding for matching
    const embedding = await embed(`${category}. ${bio}`);

    // 2. Save the profile
    const [saved] = await db
      .insert(profiles)
      .values({
        userId: session.userId,
        bio: bio,
        category: category,
        skills: [category], // using category as a skill tag
        city: city,
        lat: lat,
        lng: lng,
        embedding: embedding,
      })
      .onConflictDoUpdate({
        target: profiles.userId,
        set: {
          bio: bio,
          category: category,
          skills: [category],
          city: city,
          lat: lat,
          lng: lng,
          embedding: embedding,
        },
      })
      .returning();

    // 3. Save the images if they uploaded any
    if (images && images.length > 0) {
      const imageValues = images.map((url: string) => ({
        profileId: saved.id,
        url: url,
      }));
      await db.insert(portfolioImages).values(imageValues);
    }

    return NextResponse.json(saved);
  } catch (error: any) { // <-- Add : any here
    console.error("PROFILE ERROR:", error);
    return NextResponse.json(
      { error: error?.message || String(error) || 'Failed to create profile' }, 
      { status: 500 }
    );
}
}
export async function GET() {
  const session = await getSession();
  if (!session?.userId) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  
  const [p] = await db.select().from(profiles).where(eq(profiles.userId, session.userId));
  if (!p) return NextResponse.json(null);

  const imgs = await db.select().from(portfolioImages).where(eq(portfolioImages.profileId, p.id));
  
  return NextResponse.json({ ...p, images: imgs });
}