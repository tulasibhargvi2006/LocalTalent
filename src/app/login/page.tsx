'use client';
import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

    async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    
    try {
      const res = await signIn('credentials', {
        ...form,
        redirect: false,
      });
      
      // If NextAuth returns nothing, or the login failed (res.ok is false), show error!
      if (!res || res.error || !res.ok) {
        return setError('Invalid email or password');
      }
      
      // Only redirect if we are 100% sure it succeeded
      router.push('/profile');
      router.refresh();
    } catch (err) {
      setError('Something went wrong. Please try again.');
    }
  }
  return (
    <main className="mx-auto max-w-md p-6 mt-10 bg-white shadow rounded-lg border">
      <h1 className="text-2xl font-bold mb-6 text-center">Welcome Back</h1>
      {error && <p className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm">{error}</p>}
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <input 
          type="email" placeholder="Email" required
          className="w-full border p-3 rounded focus:ring-2 focus:ring-blue-500 outline-none"
          onChange={e => setForm({...form, email: e.target.value})}
        />
        <input 
          type="password" placeholder="Password" required
          className="w-full border p-3 rounded focus:ring-2 focus:ring-blue-500 outline-none"
          onChange={e => setForm({...form, password: e.target.value})}
        />
        <button type="submit" className="w-full bg-black text-white p-3 rounded font-semibold hover:bg-gray-800 transition">
          Log In
        </button>
      </form>
      
      <p className="mt-4 text-center text-sm text-gray-600">
        Need an account? <Link href="/register" className="text-blue-600 hover:underline">Sign up</Link>
      </p>
    </main>
  );
}