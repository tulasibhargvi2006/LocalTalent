import { db } from '@/db';
import { profiles, users, portfolioImages } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { notFound } from 'next/navigation';

// 1. Update the typing here
export default async function ProviderProfile({ params }: { params: Promise<{ id: string }> }) {
  // 2. Await the params
  const resolvedParams = await params;
  const id = resolvedParams.id;

  const [result] = await db
    .select({
      profile: profiles,
      user: users,
    })
    .from(profiles)
    .innerJoin(users, eq(users.id, profiles.userId))
    .where(eq(profiles.id, id));


  if (!result) return notFound();

  const images = await db
    .select()
    .from(portfolioImages)
    .where(eq(portfolioImages.profileId, id));

  const { profile, user } = result;

  return (
    <main className="mx-auto max-w-3xl p-6 mt-10">
      <div className="bg-white rounded-2xl border p-8 shadow-sm">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-3xl font-bold mb-1">{user.name}</h1>
            <p className="text-gray-500 capitalize">{profile.category} • {profile.city || 'Local'}</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-yellow-600">★ {profile.avgRating.toFixed(1)}</div>
            <div className="text-sm text-gray-500">{profile.ratingCount} reviews</div>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="font-semibold text-lg mb-2">About</h2>
          <p className="text-gray-700 leading-relaxed">{profile.bio}</p>
        </div>

        <div className="mb-8">
          <h2 className="font-semibold text-lg mb-2">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {profile.skills.map(skill => (
              <span key={skill} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {images.length > 0 && (
          <div>
            <h2 className="font-semibold text-lg mb-3">Portfolio</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {images.map(img => (
                <img key={img.id} src={img.url} alt="Work" className="w-full h-48 object-cover rounded-xl border" />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}