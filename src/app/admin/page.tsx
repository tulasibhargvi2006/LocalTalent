import { db } from '@/db';
import { reports, profiles, users, reviews } from '@/db/schema';
import { eq, or, ilike, desc } from 'drizzle-orm';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import Link from 'next/link';
import AdminSearch from '@/components/AdminSearch';
import DeleteUserButton from '@/components/DeleteUserButton';

export const instant = false;

export default async function AdminDashboard({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const session = await getServerSession(authOptions);
  const resolvedParams = await searchParams;
  const searchQuery = resolvedParams.q || '';
  
  const ADMIN_EMAIL = '24B11DS038@adityauniversity.in'; 
  
  if (!session || session.user?.email !== ADMIN_EMAIL) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center p-10 bg-white rounded-3xl shadow-xl border border-slate-100 max-w-md">
          <div className="text-5xl mb-4">🚫</div>
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Access Denied</h1>
          <p className="text-slate-500">You do not have permission to view this page.</p>
        </div>
      </div>
    );
  }

  // 1. Fetch Base Stats
  const allUsersData = await db.select().from(users);
  const allProfiles = await db.select().from(profiles);
  const allReviews = await db.select().from(reviews);
  
  // 2. Fetch Reports
  const pendingReports = await db
    .select({ report: reports, profile: profiles, user: users })
    .from(reports)
    .innerJoin(profiles, eq(reports.reportedProfileId, profiles.id))
    .innerJoin(users, eq(profiles.userId, users.id))
    .orderBy(desc(reports.createdAt));

  // 3. Fetch ALL Users (with Search Logic)
  const searchCondition = searchQuery
    ? or(
        ilike(users.name, `%${searchQuery}%`),
        ilike(users.email, `%${searchQuery}%`),
        ilike(profiles.category, `%${searchQuery}%`),
        ilike(profiles.city, `%${searchQuery}%`),
        ilike(profiles.phone, `%${searchQuery}%`)
      )
    : undefined;

  const allUsersWithProfiles = await db
    .select({ user: users, profile: profiles })
    .from(users)
    .leftJoin(profiles, eq(users.id, profiles.userId))
    .where(searchCondition)
    .orderBy(desc(users.createdAt));

  return (
    <main className="min-h-screen bg-[#F8F9FC] p-6 lg:p-10 animate-fade-in-up">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* HEADER */}
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Admin Control Center</h1>
          <p className="text-slate-500 font-medium mt-1">Manage users, reviews, and platform safety.</p>
        </div>

        {/* STATS OVERVIEW */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
            <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
            <p className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-2">Total Users</p>
            <p className="text-4xl font-extrabold text-slate-900">{allUsersData.length}</p>
          </div>
          
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
            <p className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-2">Total Workers</p>
            <p className="text-4xl font-extrabold text-blue-600">{allProfiles.length}</p>
          </div>
          
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
            <p className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-2">Total Reviews</p>
            <p className="text-4xl font-extrabold text-emerald-600">{allReviews.length}</p>
          </div>
          
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
            <div className="absolute top-0 right-0 w-24 h-24 bg-rose-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
            <p className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-2">Active Reports</p>
            <p className="text-4xl font-extrabold text-rose-600">{pendingReports.length}</p>
          </div>
        </div>

        {/* REPORTED PROFILES */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 lg:p-8">
          <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-3">
            <span className="w-2 h-6 bg-rose-500 rounded-full"></span>
            Reported Profiles
          </h2>
          
          {pendingReports.length === 0 ? (
            <div className="text-center py-8 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
              <p className="text-slate-500 font-medium">No reports found. The community is behaving!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {pendingReports.map(item => (
                <div key={item.report.id} className="border border-rose-100 p-5 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center bg-rose-50/50 gap-4">
                  <div>
                    <p className="font-bold text-lg text-slate-900">
                      <Link href={`/providers/${item.profile.id}`} className="hover:underline text-rose-700">
                        {item.user.name}
                      </Link> 
                      <span className="text-slate-500 font-normal text-sm ml-2">({item.user.email})</span>
                    </p>
                    <p className="text-sm text-slate-700 mt-1"><span className="font-semibold">Reason:</span> {item.report.reason}</p>
                  </div>
                  <DeleteUserButton userId={item.user.id} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ALL USERS DIRECTORY */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
          
          <div className="p-6 lg:p-8 border-b border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-3">
                <span className="w-2 h-6 bg-indigo-500 rounded-full"></span>
                {searchQuery ? `Search Results for "${searchQuery}"` : 'All Registered Users'}
              </h2>
              {searchQuery && (
                <p className="text-sm text-slate-500 mt-2">Found {allUsersWithProfiles.length} results.</p>
              )}
            </div>
            <AdminSearch />
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="p-4 font-bold text-slate-500 text-sm uppercase tracking-wider">User</th>
                  <th className="p-4 font-bold text-slate-500 text-sm uppercase tracking-wider">Role</th>
                  <th className="p-4 font-bold text-slate-500 text-sm uppercase tracking-wider">Category</th>
                  <th className="p-4 font-bold text-slate-500 text-sm uppercase tracking-wider">Location / Phone</th>
                  <th className="p-4 font-bold text-slate-500 text-sm uppercase tracking-wider">Rating</th>
                  <th className="p-4 font-bold text-slate-500 text-sm uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {allUsersWithProfiles.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-10 text-center text-slate-500 font-medium">No users found matching your search.</td>
                  </tr>
                ) : (
                  allUsersWithProfiles.map(item => (
                    <tr key={item.user.id} className="hover:bg-slate-50/80 transition-colors group">
                      
                      {/* 👇 THIS IS THE UPDATED USER COLUMN WITH VERIFIED BADGES 👇 */}
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-sm">
                            {item.user.name.charAt(0)}
                          </div>
                          <div>
                            {item.profile ? (
                              <Link href={`/providers/${item.profile.id}`} className="font-bold text-slate-900 hover:text-indigo-600 transition-colors">
                                {item.user.name}
                              </Link>
                            ) : (
                              <span className="font-bold text-slate-900">{item.user.name}</span>
                            )}
                            
                            <div className="flex items-center gap-2 mt-0.5">
                              <p className="text-xs text-slate-500">{item.user.email}</p>
                              {item.user.emailVerified ? (
                                <span className="text-[10px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded font-bold uppercase">Verified</span>
                              ) : (
                                <span className="text-[10px] bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded font-bold uppercase">Unverified</span>
                              )}
                            </div>
                          </div>
                        </div>
                      </td>
                      {/* 👆 END OF UPDATED USER COLUMN 👆 */}

                      <td className="p-4">
                        {item.profile ? (
                          <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold">Worker</span>
                        ) : (
                          <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-bold">Requester</span>
                        )}
                      </td>

                      <td className="p-4">
                        {item.profile ? (
                          <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold capitalize">
                            {item.profile.category}
                          </span>
                        ) : (
                          <span className="text-slate-400 text-sm">—</span>
                        )}
                      </td>

                      <td className="p-4">
                        {item.profile ? (
                          <>
                            <p className="text-sm text-slate-700 font-medium">{item.profile.city || 'N/A'}</p>
                            {item.profile.phone && <p className="text-xs text-slate-500 mt-1">📞 {item.profile.phone}</p>}
                          </>
                        ) : (
                          <span className="text-slate-400 text-sm">—</span>
                        )}
                      </td>

                      <td className="p-4">
                        {item.profile ? (
                          <div className="flex items-center gap-1">
                            <span className="text-amber-500 text-lg">★</span>
                            <span className="font-bold text-slate-900">{item.profile.avgRating.toFixed(1)}</span>
                            <span className="text-xs text-slate-400">({item.profile.ratingCount})</span>
                          </div>
                        ) : (
                          <span className="text-slate-400 text-sm">—</span>
                        )}
                      </td>

                      <td className="p-4 text-right flex items-center justify-end gap-3">
                        {item.profile && (
                          <Link 
                            href={`/providers/${item.profile.id}`} 
                            target="_blank" 
                            className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-xl text-sm font-bold hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm"
                          >
                            View
                          </Link>
                        )}
                        <DeleteUserButton userId={item.user.id} />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </main>
  );
}