'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      
      const data = await res.json();
      
      if (!res.ok || data.error) {
        setError(data.error || 'Failed to create account');
        setLoading(false);
        return;
      }
      
      // Show the success message instead of redirecting
      setSuccessMessage(data.message || 'Account created! Please check your email to verify your account.');
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[calc(100vh-64px)] flex bg-white">
      
      {/* LEFT SIDE: Image */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-slate-900 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
          alt="People working" 
          className="absolute inset-0 w-full h-full object-cover opacity-40 animate-[pulse_10s_ease-in-out_infinite]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-indigo-900 via-indigo-900/60 to-transparent" />
        
        <div className="relative z-10 flex flex-col justify-end p-16 text-white h-full animate-fade-in-up">
          <h2 className="text-4xl font-bold mb-4 leading-tight">
            Start Your Journey Today.
          </h2>
          <p className="text-lg text-slate-300 max-w-md">
            Whether you want to hire or offer your skills, LocalTalent makes it seamless and secure.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE: Form or Success Message */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 bg-[#F8F9FC]">
        <div className="w-full max-w-md animate-fade-in-up delay-100">
          
          {successMessage ? (
            /* SUCCESS STATE */
            <div className="text-center bg-white p-10 rounded-3xl border border-green-100 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)]">
              <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">✉️</span>
              </div>
              <h1 className="text-3xl font-extrabold text-slate-900 mb-3">Check Your Email</h1>
              <p className="text-slate-600 mb-8 leading-relaxed">
                {successMessage}
              </p>
              
              <div className="space-y-3">
                <Link 
                  href="/login" 
                  className="inline-block w-full bg-slate-900 text-white p-4 rounded-xl font-bold text-lg shadow-xl shadow-slate-900/20 hover:bg-slate-800 transition-all"
                >
                  Go to Login
                </Link>
                {/* 👇 ADDED RESET BUTTON */}
                <button 
                  onClick={() => {
                    setSuccessMessage('');
                    setForm({ name: '', email: '', password: '' });
                  }}
                  className="inline-block w-full bg-white border border-slate-200 text-slate-700 p-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all"
                >
                  Try a different email
                </button>
              </div>
            </div>
          ) : (
            /* FORM STATE */
            <>
              <div className="mb-10 text-center lg:text-left">
                <h1 className="text-4xl font-extrabold text-slate-900 mb-2">Create Account</h1>
                <p className="text-slate-500 font-medium">Join the community and discover local talent.</p>
              </div>

              {error && (
                <div className="bg-rose-50 text-rose-600 p-4 rounded-xl mb-6 text-sm font-medium border border-rose-100">
                  {error}
                </div>
              )}
              
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    required
                    placeholder="John Doe"
                    className="w-full bg-white border border-slate-200 p-4 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all font-medium shadow-sm"
                    onChange={e => setForm({...form, name: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    required
                    placeholder="you@example.com"
                    className="w-full bg-white border border-slate-200 p-4 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all font-medium shadow-sm"
                    onChange={e => setForm({...form, email: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Password</label>
                  <input 
                    type="password" 
                    required
                    placeholder="Create a strong password"
                    className="w-full bg-white border border-slate-200 p-4 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all font-medium shadow-sm"
                    onChange={e => setForm({...form, password: e.target.value})}
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-indigo-600 text-white p-4 rounded-xl font-bold text-lg shadow-xl shadow-indigo-500/30 hover:bg-indigo-700 hover:-translate-y-0.5 transition-all disabled:opacity-50 mt-4"
                >
                  {loading ? 'Creating Account...' : 'Sign Up Now'}
                </button>
              </form>
              
              <p className="mt-8 text-center text-slate-600 font-medium">
                Already have an account? <Link href="/login" className="text-indigo-600 font-bold hover:underline">Log in</Link>
              </p>
            </>
          )}

        </div>
      </div>
    </div>
  );
}