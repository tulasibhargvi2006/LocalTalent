// 'use client';
// import { useState } from 'react';
// import { useRouter } from 'next/navigation';
// import Link from 'next/link';

// export default function RegisterPage() {
//   const router = useRouter();
//   const [form, setForm] = useState({ name: '', email: '', password: '' });
//   const [error, setError] = useState('');

//   async function handleSubmit(e: React.FormEvent) {
//     e.preventDefault();
//     setError('');
    
//     const res = await fetch('/api/register', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(form),
//     });
    
//     const data = await res.json();
//     if (data.error) return setError(data.error);
    
//     router.push('/login'); // Redirect to login after success
//   }

//   return (
//     <main className="mx-auto max-w-md p-6 mt-10">
//       <h1 className="text-2xl font-bold mb-6">Create an Account</h1>
//       {error && <p className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</p>}
      
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <input 
//           type="text" placeholder="Full Name" required
//           className="w-full border p-3 rounded"
//           onChange={e => setForm({...form, name: e.target.value})}
//         />
//         <input 
//           type="email" placeholder="Email" required
//           className="w-full border p-3 rounded"
//           onChange={e => setForm({...form, email: e.target.value})}
//         />
//         <input 
//           type="password" placeholder="Password" required
//           className="w-full border p-3 rounded"
//           onChange={e => setForm({...form, password: e.target.value})}
//         />
//         <button type="submit" className="w-full bg-black text-white p-3 rounded font-semibold">
//           Sign Up
//         </button>
//       </form>
      
//       <p className="mt-4 text-center text-gray-600">
//         Already have an account? <Link href="/login" className="text-blue-600 underline">Log in</Link>
//       </p>
//     </main>
//   );
// }

'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    const res = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    
    const data = await res.json();
    if (data.error) {
      setError(data.error);
      setLoading(false);
      return;
    }
    
    router.push('/login');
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

      {/* RIGHT SIDE: Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 bg-[#F8F9FC]">
        <div className="w-full max-w-md animate-fade-in-up delay-100">
          <div className="mb-10 text-center lg:text-left">
            <h1 className="text-4xl font-extrabold text-slate-900 mb-2">Create Account</h1>
            <p className="text-slate-500 font-medium">Join the community and discover local talent.</p>
          </div>

          {error && <div className="bg-rose-50 text-rose-600 p-4 rounded-xl mb-6 text-sm font-medium border border-rose-100">{error}</div>}
          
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
        </div>
      </div>
    </div>
  );
}