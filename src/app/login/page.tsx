// 'use client';
// import { useState } from 'react';
// import { signIn } from 'next-auth/react';
// import { useRouter } from 'next/navigation';
// import Link from 'next/link';

// export default function LoginPage() {
//   const router = useRouter();
//   const [form, setForm] = useState({ email: '', password: '' });
//   const [error, setError] = useState('');

//     async function handleSubmit(e: React.FormEvent) {
//     e.preventDefault();
//     setError('');
    
//     try {
//       const res = await signIn('credentials', {
//         ...form,
//         redirect: false,
//       });
      
//       // If NextAuth returns nothing, or the login failed (res.ok is false), show error!
//       if (!res || res.error || !res.ok) {
//         return setError('Invalid email or password');
//       }
      
//       // Only redirect if we are 100% sure it succeeded
//       router.push('/profile');
//       router.refresh();
//     } catch (err) {
//       setError('Something went wrong. Please try again.');
//     }
//   }
//   return (
//     <main className="mx-auto max-w-md p-6 mt-10 bg-white shadow rounded-lg border">
//       <h1 className="text-2xl font-bold mb-6 text-center">Welcome Back</h1>
//       {error && <p className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm">{error}</p>}
      
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <input 
//           type="email" placeholder="Email" required
//           className="w-full border p-3 rounded focus:ring-2 focus:ring-blue-500 outline-none"
//           onChange={e => setForm({...form, email: e.target.value})}
//         />
//         <input 
//           type="password" placeholder="Password" required
//           className="w-full border p-3 rounded focus:ring-2 focus:ring-blue-500 outline-none"
//           onChange={e => setForm({...form, password: e.target.value})}
//         />
//         <button type="submit" className="w-full bg-black text-white p-3 rounded font-semibold hover:bg-gray-800 transition">
//           Log In
//         </button>
//       </form>
      
//       <p className="mt-4 text-center text-sm text-gray-600">
//         Need an account? <Link href="/register" className="text-blue-600 hover:underline">Sign up</Link>
//       </p>
//     </main>
//   );
// }
'use client';
import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      const res = await signIn('credentials', {
        ...form,
        redirect: false,
      });
      
      if (!res || res.error || !res.ok) {
        setError('Invalid email or password');
        setLoading(false);
        return;
      }
      
      router.push('/profile');
      router.refresh();
    } catch (err) {
      setError('Something went wrong. Please try again.');
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[calc(100vh-64px)] flex bg-white">
      
      {/* LEFT SIDE: Beautiful Image */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-slate-900 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
          alt="Community working" 
          className="absolute inset-0 w-full h-full object-cover opacity-40 animate-[pulse_10s_ease-in-out_infinite]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
        
        <div className="relative z-10 flex flex-col justify-end p-16 text-white h-full animate-fade-in-up">
          <h2 className="text-4xl font-bold mb-4 leading-tight">
            Connecting Communities.<br/>One Skill at a Time.
          </h2>
          <p className="text-lg text-slate-300 max-w-md">
            Join thousands of neighbors exchanging skills, building trust, and getting things done.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE: Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 bg-[#F8F9FC]">
        <div className="w-full max-w-md animate-fade-in-up delay-100">
          <div className="mb-10 text-center lg:text-left">
            <h1 className="text-4xl font-extrabold text-slate-900 mb-2">Welcome Back</h1>
            <p className="text-slate-500 font-medium">Log in to your LocalTalent account.</p>
          </div>

          {error && <div className="bg-rose-50 text-rose-600 p-4 rounded-xl mb-6 text-sm font-medium border border-rose-100 animate-[shake_0.5s_ease-in-out]">{error}</div>}
          
          <form onSubmit={handleSubmit} className="space-y-5">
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
                placeholder="••••••••"
                className="w-full bg-white border border-slate-200 p-4 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all font-medium shadow-sm"
                onChange={e => setForm({...form, password: e.target.value})}
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-slate-900 text-white p-4 rounded-xl font-bold text-lg shadow-xl shadow-slate-900/20 hover:bg-indigo-600 hover:-translate-y-0.5 transition-all disabled:opacity-50 mt-4"
            >
              {loading ? 'Authenticating...' : 'Sign In'}
            </button>
          </form>
          
          <p className="mt-8 text-center text-slate-600 font-medium">
            Don't have an account? <Link href="/register" className="text-indigo-600 font-bold hover:underline">Sign up for free</Link>
          </p>
        </div>
      </div>
    </div>
  );
}