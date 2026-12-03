import { db } from '@/db';
import { reports, profiles, users, reviews } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import Link from 'next/link'; // 👈 Added Link import

export const instant = false;

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions);
  
  // SECURITY: Replace this with your actual login email
  const ADMIN_EMAIL = '24B11DS038@adityauniversity.in'; 
  
  if (!session || session.user?.email !== ADMIN_EMAIL) {
    return (
      <div className="p-20 text-center">
        <h1 className="text-3xl font-bold text-red-600 mb-4">Access Denied</h1>
        <p className="text-gray-600">You do not have permission to view this page.</p>
      </div>
    );
  }

  // 1. Fetch Stats
  const allUsers = await db.select().from(users);
  const allProfiles = await db.select().from(profiles);
  const allReviews = await db.select().from(reviews);
  
  // 2. Fetch Reports (Joined with user/profile)
  const pendingReports = await db
    .select({ report: reports, profile: profiles, user: users })
    .from(reports)
    .innerJoin(profiles, eq(reports.reportedProfileId, profiles.id))
    .innerJoin(users, eq(profiles.userId, users.id));

  // 3. Fetch All Workers (Joined with user details)
  const allWorkers = await db
    .select({ profile: profiles, user: users })
    .from(profiles)
    .innerJoin(users, eq(users.id, profiles.userId));

  return (
    <main className="p-8 max-w-6xl mx-auto mt-10 pb-20">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Admin Control Center</h1>
      
      {/* STATS OVERVIEW */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
        <div className="bg-white p-6 rounded-xl border shadow-sm">
          <p className="text-gray-500 text-sm font-medium">Total Users</p>
          <p className="text-3xl font-bold text-gray-800">{allUsers.length}</p>
        </div>
        <div className="bg-white p-6 rounded-xl border shadow-sm">
          <p className="text-gray-500 text-sm font-medium">Total Workers</p>
          <p className="text-3xl font-bold text-blue-600">{allProfiles.length}</p>
        </div>
        <div className="bg-white p-6 rounded-xl border shadow-sm">
          <p className="text-gray-500 text-sm font-medium">Total Reviews</p>
          <p className="text-3xl font-bold text-green-600">{allReviews.length}</p>
        </div>
        <div className="bg-white p-6 rounded-xl border shadow-sm">
          <p className="text-gray-500 text-sm font-medium">Active Reports</p>
          <p className="text-3xl font-bold text-red-600">{pendingReports.length}</p>
        </div>
      </div>

      {/* REPORTED PROFILES SECTION */}
      <div className="bg-white rounded-xl border shadow-sm p-6 mb-10">
        <h2 className="text-2xl font-bold text-red-600 mb-4 flex items-center gap-2">
          🚨 Reported Profiles ({pendingReports.length})
        </h2>
        
        {pendingReports.length === 0 ? (
          <p className="text-gray-500 italic">No reports found. The community is behaving!</p>
        ) : (
          <div className="space-y-4">
            {pendingReports.map(item => (
              <div key={item.report.id} className="border border-red-200 p-4 rounded-lg flex flex-col sm:flex-row justify-between items-start sm:items-center bg-red-50 gap-4">
                <div>
                  <p className="font-bold text-lg">
                    <Link href={`/providers/${item.profile.id}`} className="hover:underline text-red-700">
                      {item.user.name}
                    </Link> 
                    <span className="text-gray-600 font-normal text-sm ml-2">({item.user.email})</span>
                  </p>
                  <p className="text-sm text-gray-700 mt-1"><span className="font-semibold">Reason:</span> {item.report.reason}</p>
                </div>
                <button className="bg-red-600 text-white px-4 py-2 rounded font-semibold hover:bg-red-700">
                  Delete User
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ALL WORKERS DIRECTORY */}
      <div className="bg-white rounded-xl border shadow-sm p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">All Registered Workers</h2>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="p-3 font-semibold text-gray-600">Name</th>
                <th className="p-3 font-semibold text-gray-600">Category</th>
                <th className="p-3 font-semibold text-gray-600">Location</th>
                <th className="p-3 font-semibold text-gray-600">Contact</th>
                <th className="p-3 font-semibold text-gray-600">Rating</th>
                <th className="p-3 font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {allWorkers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-6 text-center text-gray-500">No workers have registered yet.</td>
                </tr>
              ) : (
                allWorkers.map(worker => (
                  <tr key={worker.profile.id} className="border-b hover:bg-gray-50">
                    {/* 👇 HERE IS THE CLICKABLE NAME */}
                    <td className="p-3 font-medium">
                      <Link href={`/providers/${worker.profile.id}`} className="text-blue-600 hover:text-blue-800 hover:underline">
                        {worker.user.name}
                      </Link>
                    </td>
                    
                    <td className="p-3 capitalize">{worker.profile.category}</td>
                    <td className="p-3">{worker.profile.city || 'N/A'}</td>
                    <td className="p-3 text-sm text-gray-500">
                      {worker.user.email}<br/>
                      {worker.profile.phone && `📞 ${worker.profile.phone}`}
                    </td>
                    <td className="p-3">
                      <span className="text-yellow-600 font-bold">★ {worker.profile.avgRating.toFixed(1)}</span>
                      <span className="text-xs text-gray-500 block">({worker.profile.ratingCount} reviews)</span>
                    </td>
                    <td className="p-3">
                      {/* 👇 ADDED A BUTTON STYLE LINK HERE TOO */}
                      <Link 
                        href={`/providers/${worker.profile.id}`} 
                        target="_blank" 
                        className="bg-gray-100 border text-gray-700 px-3 py-1 rounded text-xs font-semibold hover:bg-gray-200 transition"
                      >
                        View Profile
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}