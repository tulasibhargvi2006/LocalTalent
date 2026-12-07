// src/app/forgot-password/page.tsx
'use client';
import { useState } from 'react';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    
    const res = await fetch('/api/auth/forgot-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    
    const data = await res.json();
    setMessage(data.message || 'If an account exists, a reset link has been sent.');
    setLoading(false);
  };

  return (
    <main className="max-w-md mx-auto p-6 mt-20">
      <h1 className="text-3xl font-bold mb-6">Forgot Password</h1>
      {message && <div className="bg-blue-50 text-blue-700 p-4 rounded mb-4">{message}</div>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input 
          type="email" placeholder="Your Email" required
          className="w-full border p-3 rounded"
          value={email} onChange={e => setEmail(e.target.value)}
        />
        <button type="submit" disabled={loading} className="w-full bg-black text-white p-3 rounded">
          {loading ? 'Sending...' : 'Send Reset Link'}
        </button>
      </form>
    </main>
  );
}