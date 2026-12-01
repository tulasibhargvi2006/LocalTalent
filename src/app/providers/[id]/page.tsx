import { db } from '@/db';
import { profiles, users, portfolioImages } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { notFound } from 'next/navigation';

// 👇 ADD THIS LINE HERE
export const instant = false;

export default async function ProviderProfile({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const id = resolvedParams.id;

  const [result] = await db
    .select({ profile: profiles, user: users })
    .from(profiles)
    .innerJoin(users, eq(users.id, profiles.userId))
    .where(eq(profiles.id, id));

  if (!result) return notFound();

  // ... rest of the file stays exactly the same ...

  const images = await db
    .select()
    .from(portfolioImages)
    .where(eq(portfolioImages.profileId, id));

  const { profile, user } = result;

  return (
    <main className="mx-auto max-w-3xl p-6 mt-10">
      <div className="bg-white rounded-2xl border p-8 shadow-sm">
        <div className="flex justify-between items-start mb-6 border-b pb-6">
          <div>
            <h1 className="text-3xl font-bold mb-1">{user.name}</h1>
            <p className="text-gray-600 capitalize font-medium">{profile.category} • {profile.city || 'Local'}</p>
            <div className="flex gap-4 text-sm text-gray-500 mt-2">
              {profile.age && <span>Age: {profile.age}</span>}
              {profile.gender && <span className="capitalize">Gender: {profile.gender}</span>}
              {profile.experienceYears && <span>{profile.experienceYears} Years Exp.</span>}
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-yellow-600">★ {profile.avgRating.toFixed(1)}</div>
            <div className="text-sm text-gray-500">{profile.ratingCount} reviews</div>
          </div>
        </div>

        <div className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-50 p-4 rounded-xl border">
          <div>
            <h3 className="text-xs text-gray-500 uppercase font-semibold mb-1">Contact Info</h3>
            <p className="text-gray-800 font-medium">📧 {user.email}</p>
            {profile.phone && <p className="text-gray-800 font-medium">📞 {profile.phone}</p>}
          </div>
          <div>
             <h3 className="text-xs text-gray-500 uppercase font-semibold mb-1">Location</h3>
             <p className="text-gray-800 font-medium">{profile.city || 'Not specified'}</p>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="font-semibold text-lg mb-2">About / Experience</h2>
          <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{profile.bio}</p>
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