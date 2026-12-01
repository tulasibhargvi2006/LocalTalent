import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import Link from 'next/link';
import LogoutButton from './LogoutButton';
import { connection } from 'next/server'; // 👈 Import this

export default async function NavbarWrapper() {
  await connection(); // 👈 Tells Next.js this is a dynamic component

  const session = await getServerSession(authOptions);

  return (
    <div className="flex gap-6 text-sm font-medium items-center">
      {session ? (
        <>
          <Link href="/profile" className="hover:text-blue-600 transition">My Dashboard</Link>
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