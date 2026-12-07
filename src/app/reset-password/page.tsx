// src/app/reset-password/page.tsx
'use client';
import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';

export default function ResetPasswordPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get('token');
  
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirm) return setMessage('Passwords do not match.');
    setLoading(true);

    const res = await fetch('/api/auth/reset-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token, newPassword: password }),
    });

    const data = await res.json();
    if (res.ok) {
      setMessage('Password reset successfully! Redirecting to login...');
      setTimeout(() => router.push('/login'), 2000);
    } else {
      setMessage(data.error || 'Failed to reset password.');
      setLoading(false);
    }
  };

  if (!token) return <div className="p-10 text-center">Invalid or missing token.</div>;

  return (
    <main className="max-w-md mx-auto p-6 mt-20">
      <h1 className="text-3xl font-bold mb-6">Reset Password</h1>
      {message && <div className="bg-blue-50 text-blue-700 p-4 rounded mb-4">{message}</div>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input 
          type="password" placeholder="New Password" required
          className="w-full border p-3 rounded"
          value={password} onChange={e => setPassword(e.target.value)}
        />
        <input 
          type="password" placeholder="Confirm New Password" required
          className="w-full border p-3 rounded"
          value={confirm} onChange={e => setConfirm(e.target.value)}
        />
        <button type="submit" disabled={loading} className="w-full bg-black text-white p-3 rounded">
          {loading ? 'Resetting...' : 'Reset Password'}
        </button>
      </form>
    </main>
  );
}