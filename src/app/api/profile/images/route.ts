import { NextResponse } from 'next/server';
import { db } from '@/db';
import { portfolioImages, profiles } from '@/db/schema';
import { eq, and } from 'drizzle-orm';
import { getSession } from '@/lib/auth';

export async function GET() {
  const session = await getSession();
  if (!session?.userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const [profile] = await db.select().from(profiles).where(eq(profiles.userId, session.userId));
  if (!profile) return NextResponse.json([]);

  const images = await db.select().from(portfolioImages).where(eq(portfolioImages.profileId, profile.id));
  return NextResponse.json(images);
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session?.userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { url } = await req.json();
  if (!url) return NextResponse.json({ error: 'Missing URL' }, { status: 400 });

  const [profile] = await db.select().from(profiles).where(eq(profiles.userId, session.userId));
  if (!profile) {
    return NextResponse.json({ error: 'Profile not found. Please click "Create Profile" first.' }, { status: 404 });
  }

  const [newImage] = await db.insert(portfolioImages).values({
    profileId: profile.id,
    url,
  }).returning();

  return NextResponse.json(newImage);
}

export async function DELETE(req: Request) {
  const session = await getSession();
  if (!session?.userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const imageId = searchParams.get('id');
  if (!imageId) return NextResponse.json({ error: 'Missing image ID' }, { status: 400 });

  const [profile] = await db.select().from(profiles).where(eq(profiles.userId, session.userId));
  if (!profile) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  await db.delete(portfolioImages).where(
    and(
      eq(portfolioImages.id, imageId),
      eq(portfolioImages.profileId, profile.id)
    )
  );

  return NextResponse.json({ success: true });
}