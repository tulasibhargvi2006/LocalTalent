'use client';
import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';

export default function Navbar() {
  const { data: session, status } = useSession();

  return (
    <nav className="border-b p-4 flex justify-between items-center bg-white sticky top-0 z-10 shadow-sm">
      <Link href="/" className="font-bold text-xl tracking-tight">
        Local<span className="text-blue-600">Talent</span>
      </Link>
      
      <div className="flex gap-4 text-sm font-medium items-center">
        {status === 'loading' ? (
          <span className="text-gray-400">Loading...</span>
        ) : session ? (
          // If logged in, show these links
          <>
            <span className="text-gray-600 hidden sm:block">Hi, {session.user?.name}</span>
            <Link href="/profile" className="hover:text-blue-600 transition">My Profile</Link>
            <button 
              onClick={() => signOut({ callbackUrl: '/' })} 
              className="text-red-500 hover:text-red-700 transition"
            >
              Log out
            </button>
          </>
        ) : (
          // If logged out, show these links
          <>
            <Link href="/login" className="hover:text-blue-600 transition">Log in</Link>
            <Link href="/register" className="bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800 transition">
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}