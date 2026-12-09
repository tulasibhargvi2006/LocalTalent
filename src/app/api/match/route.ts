import { NextResponse } from 'next/server';
import { db } from '@/db';
import { sql } from 'drizzle-orm';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { text, lat, lng, radiusKm = 100, category } = body;

    // 1. Fetch ALL profiles within the radius
    const rows = await db.execute(sql`
      SELECT
        p.id, p.bio, p.category, p.skills, p.avg_rating,
        u.name,
        ROUND((earth_distance(ll_to_earth(${lat}, ${lng}),
                              ll_to_earth(p.lat, p.lng)) / 1000)::numeric, 1) AS distance_km,
        COALESCE(json_agg(pi.url) FILTER (WHERE pi.url IS NOT NULL), '[]') AS images
      FROM profiles p
      JOIN users u ON u.id = p.user_id
      LEFT JOIN portfolio_images pi ON pi.profile_id = p.id
      WHERE earth_distance(ll_to_earth(${lat}, ${lng}),
                           ll_to_earth(p.lat, p.lng)) / 1000 <= ${radiusKm}
      GROUP BY p.id, u.name
      LIMIT 50;
    `);

    const searchLower = text.toLowerCase();
    
    // 2. Score each profile
    const scoredRows = rows.map((row: any) => {
      const categoryLower = (row.category || '').toLowerCase();
      const bioLower = (row.bio || '').toLowerCase();
      const skillsLower = Array.isArray(row.skills) ? row.skills.map((s: string) => s.toLowerCase()) : [];
      
      // A. Distance Score (Max 20%)
      const distScore = Math.max(0, 1 - (row.distance_km / radiusKm)) * 0.20;
      
      // B. Rating Score (Max 10%)
      const ratingScore = (row.avg_rating / 5) * 0.10;

      // C. Keyword Match Score (Max 70%)
      let keywordMatch = false;
      
      if (category && category !== 'other' && category !== '') {
        // If the user used the dropdown, enforce it strictly
        if (categoryLower === category.toLowerCase()) keywordMatch = true;
      } else {
        // If they left it on "Other", check the text keywords
        const queryWords = searchLower.split(/[\s,]+/).filter((w: string) => w.length > 2);
        
        // Does the category match any word in the search?
        if (categoryLower && queryWords.some((w: string) => categoryLower.includes(w))) keywordMatch = true;
        // Does the bio match any word in the search?
        if (queryWords.some((w: string) => bioLower.includes(w))) keywordMatch = true;
        // Do the skills match any word in the search?
        if (skillsLower.some((s: string) => queryWords.some((w: string) => s.includes(w)))) keywordMatch = true;
      }

      // D. Final Calculation
      let matchScore = 0;
      if (keywordMatch) {
        // If they match the skill, they get a 70% base score + distance + rating
        matchScore = 0.70 + distScore + ratingScore; 
      } else {
        // If they don't match the skill, their score is chopped by 70% (so they don't show up)
        matchScore = (distScore + ratingScore) * 0.3; 
      }

      return { ...row, match_score: matchScore };
    });

    // 3. Sort by highest score
    scoredRows.sort((a: any, b: any) => b.match_score - a.match_score);

    // 4. Only show profiles that have a match score of 25% or higher
    const finalResults = scoredRows.filter((row: any) => row.match_score > 0.25);

    return NextResponse.json(finalResults);
  } catch (error: any) {
    console.error("🔴 MATCH API CRASH:", error);
    return NextResponse.json({ error: error.message || 'Failed to match' }, { status: 500 });
  }
}