import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-[calc(100vh-64px)] flex-col items-center justify-center p-6 text-center relative overflow-hidden">
      
      {/* Background Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-200/50 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-violet-200/50 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-3xl relative z-10">
        <span className="inline-block py-1 px-4 rounded-full bg-indigo-50 text-indigo-700 font-semibold text-sm mb-6 border border-indigo-100 shadow-sm">
          ✨ The #1 Local Talent Marketplace
        </span>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 text-slate-900 leading-tight">
          Find <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">Hidden Talent</span><br/>in Your Community
        </h1>
        <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
          LocalTalent connects you with skilled neighbors. Whether you need tailoring, repairs, or tutoring—find the right person right around the corner.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            href="/requests/new" 
            className="bg-slate-900 text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl shadow-slate-900/20 hover:bg-slate-800 hover:-translate-y-1 transition-all"
          >
            I need help with a task
          </Link>
          <Link 
            href="/register" 
            className="bg-white text-slate-900 border-2 border-slate-200 px-8 py-4 rounded-full font-bold text-lg shadow-sm hover:border-slate-300 hover:-translate-y-1 transition-all"
          >
            I want to offer a skill
          </Link>
        </div>
      </div>
    </main>
  );
}