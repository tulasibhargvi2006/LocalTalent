import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import Link from 'next/link';
import LogoutButton from './LogoutButton';
import { connection } from 'next/server';

export default async function NavbarWrapper() {
  await connection();
  const session = await getServerSession(authOptions);

  const ADMIN_EMAIL = '24B11DS038@adityauniversity.in'; 
  const isAdmin = session?.user?.email === ADMIN_EMAIL;

  return (
    <div className="flex gap-3 text-sm font-medium items-center">
      {session ? (
        isAdmin ? (
          <>
            <Link href="/admin" className="text-rose-600 bg-rose-50 px-4 py-2 rounded-full font-bold hover:bg-rose-100 transition">
              🛡️ Admin
            </Link>
            <Link href="/settings" className="text-slate-600 hover:text-indigo-600 transition px-2">
              Settings
            </Link>
            <LogoutButton />
          </>
        ) : (
          <>
            <Link href="/requests/new" className="text-slate-600 hover:text-indigo-600 transition px-3 py-2 rounded-lg hover:bg-slate-100">
              Find Talent
            </Link>
            <Link href="/my-requests" className="text-slate-600 hover:text-indigo-600 transition px-3 py-2 rounded-lg hover:bg-slate-100">
              My Requests
            </Link>
            
            <div className="h-6 w-px bg-slate-300 mx-2"></div>
            
            <Link href="/job-requests" className="text-slate-600 hover:text-indigo-600 transition px-3 py-2 rounded-lg hover:bg-slate-100">
              Job Requests
            </Link>
            <Link href="/profile" className="text-slate-600 hover:text-indigo-600 transition px-3 py-2 rounded-lg hover:bg-slate-100">
              My Profile
            </Link>

            <div className="h-6 w-px bg-slate-300 mx-2"></div>
            
            <Link href="/settings" className="text-slate-600 hover:text-indigo-600 transition px-2">
              ⚙️
            </Link>
            <LogoutButton />
          </>
        )
      ) : (
        <>
          <Link href="/login" className="text-slate-600 font-semibold hover:text-indigo-600 transition px-3 py-2">
            Log in
          </Link>
          <Link href="/register" className="bg-indigo-600 text-white px-6 py-2.5 rounded-full font-semibold shadow-lg shadow-indigo-500/30 hover:bg-indigo-700 hover:-translate-y-0.5 transition-all">
            Sign Up
          </Link>
        </>
      )}
    </div>
  );
}