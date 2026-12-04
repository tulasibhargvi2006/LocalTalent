// import { db } from '@/db';
// import { reports, profiles, users, reviews } from '@/db/schema';
// import { eq } from 'drizzle-orm';
// import { getServerSession } from 'next-auth';
// import { authOptions } from '@/lib/auth';
// import Link from 'next/link';

// export const instant = false;

// export default async function AdminDashboard() {
//   const session = await getServerSession(authOptions);
  
//   // SECURITY: Replace this with your actual login email
//   const ADMIN_EMAIL = '24B11DS038@adityauniversity.in'; 
  
//   if (!session || session.user?.email !== ADMIN_EMAIL) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-slate-50">
//         <div className="text-center p-10 bg-white rounded-3xl shadow-sm border border-slate-100">
//           <h1 className="text-3xl font-extrabold text-rose-600 mb-2">Access Denied</h1>
//           <p className="text-slate-500">You do not have permission to view this page.</p>
//         </div>
//       </div>
//     );
//   }

//   // 1. Fetch Stats
//   const allUsers = await db.select().from(users);
//   const allProfiles = await db.select().from(profiles);
//   const allReviews = await db.select().from(reviews);
  
//   // 2. Fetch Reports (Joined with user/profile)
//   const pendingReports = await db
//     .select({ report: reports, profile: profiles, user: users })
//     .from(reports)
//     .innerJoin(profiles, eq(reports.reportedProfileId, profiles.id))
//     .innerJoin(users, eq(profiles.userId, users.id));

//   // 3. Fetch All Workers (Joined with user details)
//   const allWorkers = await db
//     .select({ profile: profiles, user: users })
//     .from(profiles)
//     .innerJoin(users, eq(users.id, profiles.userId));

//   return (
//     <main className="min-h-screen bg-[#F8F9FC] relative pb-20 animate-fade-in-up">
//       {/* Background Glow */}
//       <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-200/40 blur-[120px] rounded-full pointer-events-none" />
      
//       <div className="relative max-w-6xl mx-auto px-4 pt-12">
        
//         {/* HEADER */}
//         <div className="mb-10 flex items-center justify-between">
//           <div>
//             <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
//               <span className="bg-indigo-600 text-white p-2 rounded-xl text-2xl">🛡️</span>
//               Admin Control Center
//             </h1>
//             <p className="text-slate-500 font-medium mt-2">Manage users, reviews, and platform health.</p>
//           </div>
//         </div>

//         {/* STATS OVERVIEW */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-10">
//           <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 transition-transform">
//             <div className="flex items-center gap-3 mb-4">
//               <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 text-xl">👥</div>
//               <p className="text-slate-500 text-sm font-bold uppercase tracking-wider">Total Users</p>
//             </div>
//             <p className="text-4xl font-extrabold text-slate-800">{allUsers.length}</p>
//           </div>

//           <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 transition-transform">
//             <div className="flex items-center gap-3 mb-4">
//               <div className="w-10 h-10 rounded-full bg-fuchsia-50 flex items-center justify-center text-fuchsia-600 text-xl">🛠️</div>
//               <p className="text-slate-500 text-sm font-bold uppercase tracking-wider">Workers</p>
//             </div>
//             <p className="text-4xl font-extrabold text-slate-800">{allProfiles.length}</p>
//           </div>

//           <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 transition-transform">
//             <div className="flex items-center gap-3 mb-4">
//               <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center text-amber-500 text-xl">⭐</div>
//               <p className="text-slate-500 text-sm font-bold uppercase tracking-wider">Reviews</p>
//             </div>
//             <p className="text-4xl font-extrabold text-slate-800">{allReviews.length}</p>
//           </div>

//           <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 transition-transform relative overflow-hidden">
//             <div className="absolute top-0 right-0 w-16 h-16 bg-rose-500 blur-[40px] opacity-20" />
//             <div className="flex items-center gap-3 mb-4 relative z-10">
//               <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center text-rose-600 text-xl">🚨</div>
//               <p className="text-slate-500 text-sm font-bold uppercase tracking-wider">Reports</p>
//             </div>
//             <p className="text-4xl font-extrabold text-rose-600 relative z-10">{pendingReports.length}</p>
//           </div>
//         </div>

//         {/* REPORTED PROFILES SECTION */}
//         <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 mb-10">
//           <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
//             🚨 Pending Reports
//             <span className="bg-rose-100 text-rose-700 py-1 px-3 rounded-full text-sm">{pendingReports.length}</span>
//           </h2>
          
//           {pendingReports.length === 0 ? (
//             <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-6 text-center">
//               <p className="text-emerald-700 font-medium text-lg">🎉 No active reports. The community is safe!</p>
//             </div>
//           ) : (
//             <div className="space-y-4">
//               {pendingReports.map(item => (
//                 <div key={item.report.id} className="border border-rose-100 p-5 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center bg-rose-50/50 hover:bg-rose-50 transition-colors gap-4">
//                   <div>
//                     <p className="font-bold text-lg text-slate-900">
//                       <Link href={`/providers/${item.profile.id}`} className="hover:text-indigo-600 hover:underline transition-colors">
//                         {item.user.name}
//                       </Link> 
//                       <span className="text-slate-500 font-normal text-sm ml-2">({item.user.email})</span>
//                     </p>
//                     <p className="text-sm text-slate-700 mt-2 bg-white/60 p-2 rounded-lg border border-rose-100 inline-block">
//                       <span className="font-bold text-rose-600">Reason:</span> {item.report.reason}
//                     </p>
//                   </div>
//                   <button className="bg-rose-600 text-white px-6 py-2.5 rounded-xl font-bold shadow-lg shadow-rose-600/30 hover:bg-rose-700 hover:-translate-y-0.5 transition-all w-full sm:w-auto">
//                     Ban User
//                   </button>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>

//         {/* ALL WORKERS DIRECTORY */}
//         <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
//           <div className="p-8 border-b border-slate-100">
//             <h2 className="text-2xl font-bold text-slate-900">Registered Workers</h2>
//             <p className="text-slate-500 text-sm mt-1">A complete directory of all service providers.</p>
//           </div>
          
//           <div className="overflow-x-auto">
//             <table className="w-full text-left border-collapse">
//               <thead>
//                 <tr className="bg-slate-50/50">
//                   <th className="p-4 font-bold text-slate-500 text-xs uppercase tracking-wider">Name</th>
//                   <th className="p-4 font-bold text-slate-500 text-xs uppercase tracking-wider">Category</th>
//                   <th className="p-4 font-bold text-slate-500 text-xs uppercase tracking-wider">Location</th>
//                   <th className="p-4 font-bold text-slate-500 text-xs uppercase tracking-wider">Contact</th>
//                   <th className="p-4 font-bold text-slate-500 text-xs uppercase tracking-wider">Rating</th>
//                   <th className="p-4 font-bold text-slate-500 text-xs uppercase tracking-wider text-right">Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {allWorkers.length === 0 ? (
//                   <tr>
//                     <td colSpan={6} className="p-10 text-center text-slate-500">No workers have registered yet.</td>
//                   </tr>
//                 ) : (
//                   allWorkers.map(worker => (
//                     <tr key={worker.profile.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors group">
//                       <td className="p-4 whitespace-nowrap">
//                         <Link href={`/providers/${worker.profile.id}`} className="font-bold text-slate-800 group-hover:text-indigo-600 transition-colors flex items-center gap-2">
//                           <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs">
//                             {worker.user.name.charAt(0)}
//                           </div>
//                           {worker.user.name}
//                         </Link>
//                       </td>
//                       <td className="p-4 whitespace-nowrap">
//                         <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-bold capitalize">
//                           {worker.profile.category}
//                         </span>
//                       </td>
//                       <td className="p-4 text-slate-600 text-sm whitespace-nowrap">{worker.profile.city || 'N/A'}</td>
//                       <td className="p-4 text-sm whitespace-nowrap">
//                         <p className="text-slate-800 font-medium">{worker.user.email}</p>
//                         {worker.profile.phone && <p className="text-slate-500">📞 {worker.profile.phone}</p>}
//                       </td>
//                       <td className="p-4 whitespace-nowrap">
//                         <div className="flex items-center gap-1.5">
//                           <span className="text-amber-500 text-lg">★</span>
//                           <span className="font-bold text-slate-800">{worker.profile.avgRating.toFixed(1)}</span>
//                           <span className="text-xs text-slate-400">({worker.profile.ratingCount})</span>
//                         </div>
//                       </td>
//                       <td className="p-4 text-right whitespace-nowrap">
//                         <Link 
//                           href={`/providers/${worker.profile.id}`} 
//                           target="_blank" 
//                           className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-xl text-sm font-bold hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all inline-block shadow-sm"
//                         >
//                           View Profile ↗
//                         </Link>
//                       </td>
//                     </tr>
//                   ))
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </main>
//   );
// }

import { db } from '@/db';
import { reports, profiles, users, reviews } from '@/db/schema';
import { eq, or, ilike, desc } from 'drizzle-orm';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import Link from 'next/link';
import AdminSearch from '@/components/AdminSearch';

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
  const allUsers = await db.select().from(users);
  const allProfiles = await db.select().from(profiles);
  const allReviews = await db.select().from(reviews);
  
  // 2. Fetch Reports
  const pendingReports = await db
    .select({ report: reports, profile: profiles, user: users })
    .from(reports)
    .innerJoin(profiles, eq(reports.reportedProfileId, profiles.id))
    .innerJoin(users, eq(profiles.userId, users.id))
    .orderBy(desc(reports.createdAt));

  // 3. Fetch Workers (with Search Logic)
  const searchCondition = searchQuery
    ? or(
        ilike(users.name, `%${searchQuery}%`),
        ilike(users.email, `%${searchQuery}%`),
        ilike(profiles.category, `%${searchQuery}%`),
        ilike(profiles.city, `%${searchQuery}%`),
        ilike(profiles.phone, `%${searchQuery}%`)
      )
    : undefined;

  const allWorkers = await db
    .select({ profile: profiles, user: users })
    .from(profiles)
    .innerJoin(users, eq(users.id, profiles.userId))
    .where(searchCondition)
    .orderBy(desc(profiles.createdAt));

  return (
    <main className="min-h-screen bg-[#F8F9FC] p-6 lg:p-10 animate-fade-in-up">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* HEADER & SEARCH */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">👩‍✈️Admin Control Center</h1>
            <p className="text-slate-500 font-medium mt-1">Manage users, reviews, and platform safety.</p>
          </div>
          <AdminSearch />
        </div>

        {/* STATS OVERVIEW */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
            <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
            <p className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-2">🧍Total Users</p>
            <p className="text-4xl font-extrabold text-slate-900">{allUsers.length}</p>
          </div>
          
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
            <p className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-2">🧑‍🔧Total Workers</p>
            <p className="text-4xl font-extrabold text-blue-600">{allProfiles.length}</p>
          </div>
          
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
            <p className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-2">📝Total Reviews</p>
            <p className="text-4xl font-extrabold text-emerald-600">{allReviews.length}</p>
          </div>
          
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
            <div className="absolute top-0 right-0 w-24 h-24 bg-rose-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
            <p className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-2">🚨Active Reports</p>
            <p className="text-4xl font-extrabold text-rose-600">{pendingReports.length}</p>
          </div>
        </div>

        {/* REPORTED PROFILES */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 lg:p-8">
          <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-3">
            <span className="w-2 h-6 bg-rose-500 rounded-full"></span>
            📍Reported Profiles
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
                  <button className="bg-rose-600 text-white px-5 py-2.5 rounded-xl font-bold shadow-sm hover:bg-rose-700 hover:shadow transition-all">
                    Delete User
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ALL WORKERS DIRECTORY */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-6 lg:p-8 border-b border-slate-100">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-3">
              <span className="w-2 h-6 bg-indigo-500 rounded-full"></span>
              {searchQuery ? `Search Results for "${searchQuery}"` : 'All Registered Workers'}
            </h2>
            {searchQuery && (
              <p className="text-sm text-slate-500 mt-2">Found {allWorkers.length} results.</p>
            )}
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="p-4 font-bold text-slate-500 text-sm uppercase tracking-wider">Name</th>
                  <th className="p-4 font-bold text-slate-500 text-sm uppercase tracking-wider">Category</th>
                  <th className="p-4 font-bold text-slate-500 text-sm uppercase tracking-wider">Location</th>
                  <th className="p-4 font-bold text-slate-500 text-sm uppercase tracking-wider">Contact</th>
                  <th className="p-4 font-bold text-slate-500 text-sm uppercase tracking-wider">Rating</th>
                  <th className="p-4 font-bold text-slate-500 text-sm uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {allWorkers.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-10 text-center text-slate-500 font-medium">No workers found.</td>
                  </tr>
                ) : (
                  allWorkers.map(worker => (
                    <tr key={worker.profile.id} className="hover:bg-slate-50/80 transition-colors group">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-sm">
                            {worker.user.name.charAt(0)}
                          </div>
                          <div>
                            <Link href={`/providers/${worker.profile.id}`} className="font-bold text-slate-900 hover:text-indigo-600 transition-colors">
                              {worker.user.name}
                            </Link>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-bold capitalize">
                          {worker.profile.category}
                        </span>
                      </td>
                      <td className="p-4 text-slate-600 font-medium">{worker.profile.city || 'N/A'}</td>
                      <td className="p-4">
                        <p className="text-sm text-slate-700 font-medium">{worker.user.email}</p>
                        {worker.profile.phone && <p className="text-xs text-slate-500 mt-1">📞 {worker.profile.phone}</p>}
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-1">
                          <span className="text-amber-500 text-lg">★</span>
                          <span className="font-bold text-slate-900">{worker.profile.avgRating.toFixed(1)}</span>
                          <span className="text-xs text-slate-400">({worker.profile.ratingCount})</span>
                        </div>
                      </td>
                      <td className="p-4 text-right">
                        <Link 
                          href={`/providers/${worker.profile.id}`} 
                          target="_blank" 
                          className="inline-block bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-xl text-sm font-bold hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm"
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

      </div>
    </main>
  );
}