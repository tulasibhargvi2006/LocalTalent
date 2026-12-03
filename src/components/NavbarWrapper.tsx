import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import Link from 'next/link';
import LogoutButton from './LogoutButton';
import { connection } from 'next/server';

export default async function NavbarWrapper() {
  await connection();
  const session = await getServerSession(authOptions);

  const ADMIN_EMAIL = '24B11DS038@adityauniversity.in'; // Your admin email
  const isAdmin = session?.user?.email === ADMIN_EMAIL;

  return (
    <div className="flex gap-4 text-sm font-medium items-center">
      {session ? (
        isAdmin ? (
          // ADMIN NAVBAR
          <>
            <Link href="/admin" className="text-red-600 font-bold hover:text-red-700 transition">
              🛡️ Admin Panel
            </Link>
            <Link href="/settings" className="hover:text-blue-600 transition">
              Settings
            </Link>
            <div className="ml-2 pl-4 border-l border-gray-300">
              <LogoutButton />
            </div>
          </>
        ) : (
          // USER / WORKER DUAL MODE NAVBAR
          <>
            {/* REQUESTER MODE LINKS */}
            <Link href="/requests/new" className="hover:text-blue-600 transition">
              Find Talent
            </Link>
            <Link href="/my-requests" className="hover:text-blue-600 transition">
              My Requests
            </Link>

            <span className="text-gray-300">|</span>

            {/* WORKER MODE LINKS */}
            <Link href="/job-requests" className="hover:text-blue-600 transition">
              Job Requests
            </Link>
            <Link href="/profile" className="hover:text-blue-600 transition">
              My Worker Profile
            </Link>

            {/* SHARED LINKS */}
            <div className="ml-2 pl-4 border-l border-gray-300 flex gap-4 items-center">
              <Link href="/settings" className="hover:text-blue-600 transition">
                Settings
              </Link>
              <LogoutButton />
            </div>
          </>
        )
      ) : (
        // LOGGED OUT
        <>
          <Link href="/login" className="hover:text-blue-600 transition">Log in</Link>
          <Link href="/register" className="bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800 transition">
            Sign Up
          </Link>
        </>
      )}
    </div>
  );
}