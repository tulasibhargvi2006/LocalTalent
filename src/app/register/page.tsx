'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    
    const res = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    
    const data = await res.json();
    if (data.error) return setError(data.error);
    
    router.push('/login'); // Redirect to login after success
  }

  return (
    <main className="mx-auto max-w-md p-6 mt-10">
      <h1 className="text-2xl font-bold mb-6">Create an Account</h1>
      {error && <p className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</p>}
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <input 
          type="text" placeholder="Full Name" required
          className="w-full border p-3 rounded"
          onChange={e => setForm({...form, name: e.target.value})}
        />
        <input 
          type="email" placeholder="Email" required
          className="w-full border p-3 rounded"
          onChange={e => setForm({...form, email: e.target.value})}
        />
        <input 
          type="password" placeholder="Password" required
          className="w-full border p-3 rounded"
          onChange={e => setForm({...form, password: e.target.value})}
        />
        <button type="submit" className="w-full bg-black text-white p-3 rounded font-semibold">
          Sign Up
        </button>
      </form>
      
      <p className="mt-4 text-center text-gray-600">
        Already have an account? <Link href="/login" className="text-blue-600 underline">Log in</Link>
      </p>
    </main>
  );
}