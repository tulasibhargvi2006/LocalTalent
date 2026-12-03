import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import Link from 'next/link';
import LogoutButton from './LogoutButton';
import { connection } from 'next/server';

export default async function NavbarWrapper() {
  await connection();
  const session = await getServerSession(authOptions);

  // Replace with your actual admin email
  const ADMIN_EMAIL = '24B11DS038@adityauniversity.in';
  const isAdmin = session?.user?.email === ADMIN_EMAIL;

  return (
    <div className="flex gap-6 text-sm font-medium items-center">
      {session ? (
        <>
          {isAdmin ? (
            // If Admin: Only show Admin Panel
            <Link href="/admin" className="text-red-600 font-bold hover:text-red-700 transition">
              🛡️ Admin Panel
            </Link>
          ) : (
            // If Normal User: Only show Worker Profile
            <Link href="/profile" className="hover:text-blue-600 transition">
              My Worker Profile
            </Link>
          )}
          <LogoutButton />
        </>
      ) : (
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