import { NextResponse } from 'next/server';
import { db } from '@/db';
import { sql } from 'drizzle-orm';
import { embed } from '@/lib/ai';

export async function POST(req: Request) {
  const { text, lat, lng, radiusKm = 50 } = await req.json();
  const requestEmbedding = await embed(text);

  const rows = await db.execute(sql`
    SELECT
      p.id, p.bio, p.category, p.skills, p.avg_rating,
      u.name,
      ROUND((earth_distance(ll_to_earth(${lat}, ${lng}),
                            ll_to_earth(p.lat, p.lng)) / 1000)::numeric, 1) AS distance_km,
      (
        0.50 * (1 - (p.embedding <=> ${sql.raw(`'[${requestEmbedding.join(',')}]'`)}::vector))
      + 0.30 * GREATEST(0, 1 - earth_distance(ll_to_earth(${lat}, ${lng}),
                                              ll_to_earth(p.lat, p.lng)) / 1000 / ${radiusKm})
      + 0.20 * (p.avg_rating / 5)
      ) AS match_score,
      COALESCE(json_agg(pi.url) FILTER (WHERE pi.url IS NOT NULL), '[]') AS images
    FROM profiles p
    JOIN users u ON u.id = p.user_id
    LEFT JOIN portfolio_images pi ON pi.profile_id = p.id
    WHERE p.embedding IS NOT NULL
      AND earth_distance(ll_to_earth(${lat}, ${lng}),
                         ll_to_earth(p.lat, p.lng)) / 1000 <= ${radiusKm}
    GROUP BY p.id, u.name
    ORDER BY match_score DESC
    LIMIT 10;
  `);

  return NextResponse.json(rows);
}