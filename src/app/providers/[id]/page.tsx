import { db } from '@/db';
import { profiles, users, portfolioImages, reviews, jobRequests } from '@/db/schema';
import { eq, desc, and } from 'drizzle-orm';
import { notFound } from 'next/navigation';
import ReviewForm from '@/components/ReviewForm';
import ReportButton from '@/components/ReportButton';
import SendRequestModal from '@/components/SendRequestModal';
import { getSession } from '@/lib/auth';

export const instant = false;

export default async function ProviderProfile({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const id = resolvedParams.id;

  const session = await getSession();
  
  const [result] = await db
    .select({ profile: profiles, user: users })
    .from(profiles)
    .innerJoin(users, eq(users.id, profiles.userId))
    .where(eq(profiles.id, id));

  if (!result) return notFound();
  const { profile, user } = result;

  // Check if the viewer is the owner
  const isOwner = session?.userId === profile.userId;

  // Check if the viewer has a completed job with this provider
  let canReview = false;
  if (session && !isOwner) {
    const completedJobs = await db.select().from(jobRequests).where(
      and(
        eq(jobRequests.requesterId, session.userId),
        eq(jobRequests.providerId, id),
        eq(jobRequests.status, 'completed')
      )
    );
    if (completedJobs.length > 0) canReview = true;
  }

  const images = await db
    .select()
    .from(portfolioImages)
    .where(eq(portfolioImages.profileId, id));

  const profileReviews = await db
    .select()
    .from(reviews)
    .where(eq(reviews.profileId, id))
    .orderBy(desc(reviews.createdAt));

  return (
    <main className="mx-auto max-w-3xl p-6 mt-10 pb-20">
      <div className="bg-white rounded-2xl border p-8 shadow-sm">
        
        {/* HEADER */}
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
            <div className="text-3xl font-bold text-yellow-600">★ {profile.avgRating.toFixed(1)}</div>
            <div className="text-sm text-gray-500">{profile.ratingCount} reviews</div>
          </div>
        </div>

        {/* HIRE BUTTON */}
        {session && !isOwner && (
          <div className="mb-8">
            <SendRequestModal providerId={profile.id} providerName={user.name} />
          </div>
        )}

        {!session && (
          <div className="mb-8 bg-blue-50 border border-blue-200 p-4 rounded-xl text-center">
            <p className="text-blue-800 mb-2 font-medium">Want to hire {user.name}?</p>
            <a href="/login" className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 inline-block">Log in to send a request</a>
          </div>
        )}

        {/* CONTACT & LOCATION */}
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

        {/* ABOUT */}
        <div className="mb-8">
          <h2 className="font-semibold text-lg mb-2">About / Experience</h2>
          <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{profile.bio}</p>
        </div>

        {/* PORTFOLIO */}
        {images.length > 0 && (
          <div className="mb-8">
            <h2 className="font-semibold text-lg mb-3">Portfolio</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {images.map(img => (
                <img key={img.id} src={img.url} alt="Work" className="w-full h-48 object-cover rounded-xl border" />
              ))}
            </div>
          </div>
        )}

        {/* REVIEWS */}
        <div className="border-t pt-8 mt-8">
          <h2 className="font-semibold text-2xl mb-6">Reviews ({profileReviews.length})</h2>
          
          {profileReviews.length === 0 ? (
            <p className="text-gray-500 mb-6 italic">No reviews yet. Be the first to hire {user.name}!</p>
          ) : (
            <div className="space-y-4 mb-8">
              {profileReviews.map(review => (
                <div key={review.id} className="border-b pb-4">
                  <div className="flex justify-between items-center mb-1">
                    <p className="font-bold text-gray-800">{review.reviewerName}</p>
                    <p className="text-yellow-600 font-bold">★ {review.rating}.0</p>
                  </div>
                  <p className="text-gray-600 text-sm">{review.comment}</p>
                  <p className="text-gray-400 text-xs mt-2">
                    {new Date(review.createdAt).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* LOCKED / UNLOCKED REVIEW FORM */}
          {canReview ? (
            <ReviewForm profileId={profile.id} />
          ) : (
             !isOwner && session && (
              <div className="bg-gray-50 border border-gray-200 p-6 rounded-xl text-center">
                <p className="text-gray-600 font-medium">Only verified customers can leave a review.</p>
                <p className="text-gray-500 text-sm mt-1">Complete a job with {user.name} to unlock this feature.</p>
              </div>
            )
          )}
        </div>

        <div className="mt-8 pt-6 border-t text-center">
          <ReportButton profileId={profile.id} />
        </div>
      </div>
    </main>
  );
}