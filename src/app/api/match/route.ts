import { NextResponse } from 'next/server';
import { db } from '@/db';
import { sql } from 'drizzle-orm';
import { embed } from '@/lib/ai';

export async function POST(req: Request) {
  try {
    const { text, lat, lng, radiusKm = 50, category } = await req.json();
    const requestEmbedding = await embed(text);

    // If the user selected a specific category (not 'other'), we strictly filter by it
    const categoryFilter = (category && category !== 'other') 
      ? sql`AND p.category = ${category}` 
      : sql``;

    const rows = await db.execute(sql`
      SELECT
        p.id, p.bio, p.category, p.skills, p.avg_rating,
        u.name,
        ROUND((earth_distance(ll_to_earth(${lat}, ${lng}),
                              ll_to_earth(p.lat, p.lng)) / 1000)::numeric, 1) AS distance_km,
        (
          -- 1. Semantic AI Match (70% weight)
          0.70 * (1 - (p.embedding <=> ${sql.raw(`'[${requestEmbedding.join(',')}]'`)}::vector))
          -- 2. Distance (15% weight)
        + 0.15 * GREATEST(0, 1 - earth_distance(ll_to_earth(${lat}, ${lng}),
                                                ll_to_earth(p.lat, p.lng)) / 1000 / ${radiusKm})
          -- 3. Rating (15% weight)
        + 0.15 * (p.avg_rating / 5)
        ) AS match_score,
        COALESCE(json_agg(pi.url) FILTER (WHERE pi.url IS NOT NULL), '[]') AS images
      FROM profiles p
      JOIN users u ON u.id = p.user_id
      LEFT JOIN portfolio_images pi ON pi.profile_id = p.id
      WHERE p.embedding IS NOT NULL
        AND earth_distance(ll_to_earth(${lat}, ${lng}),
                           ll_to_earth(p.lat, p.lng)) / 1000 <= ${radiusKm}
        ${categoryFilter} -- 👈 Apply the strict category filter here
      GROUP BY p.id, u.name
      ORDER BY match_score DESC
      LIMIT 10;
    `);

    return NextResponse.json(rows);
  } catch (error: any) {
    console.error("Match error:", error);
    return NextResponse.json({ error: error.message || 'Failed to match' }, { status: 500 });
  }
}