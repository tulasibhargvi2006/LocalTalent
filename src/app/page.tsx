
import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-[calc(100vh-64px)] flex-col items-center justify-center p-6 text-center relative overflow-hidden bg-[#F8F9FC]">
      
      {/* Animated Floating Background Orbs */}
      <div className="absolute top-[10%] left-[10%] w-72 h-72 bg-indigo-300/40 blur-[100px] rounded-full animate-float pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-violet-300/40 blur-[100px] rounded-full animate-float-delayed pointer-events-none" />
      <div className="absolute top-[40%] right-[30%] w-64 h-64 bg-fuchsia-200/40 blur-[80px] rounded-full animate-float pointer-events-none" />

      <div className="max-w-4xl relative z-10">
        {/* Staggered Badge */}
        <div className="animate-fade-in-up delay-100">
          <span className="inline-block py-1.5 px-5 rounded-full bg-indigo-50 text-indigo-700 font-bold text-sm mb-8 border border-indigo-100 shadow-sm hover:scale-105 transition-transform cursor-default">
            ✨ The #1 Local Talent Marketplace
          </span>
        </div>

        {/* Staggered Headline with Animated Gradient */}
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 text-slate-900 leading-tight animate-fade-in-up delay-200">
          Find <br className="md:hidden" />
          <span className="bg-gradient-to-r from-indigo-600 via-fuchsia-500 to-violet-600 bg-clip-text text-transparent animate-gradient-x">
            Hidden Talent
          </span>
          <br />in Your Community
        </h1>

        {/* Staggered Subtext */}
        <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto font-medium animate-fade-in-up delay-300">
          LocalTalent connects you with skilled neighbors. Whether you need tailoring, repairs, or tutoring—find the right person right around the corner.
        </p>
        
        {/* Staggered Buttons */}
        <div className="flex flex-col sm:flex-row gap-5 justify-center animate-fade-in-up delay-400">
          <Link 
            href="/requests/new" 
            className="bg-indigo-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl shadow-indigo-500/30 hover:bg-indigo-700 hover:-translate-y-1 hover:scale-105 transition-all duration-300 animate-glow"
          >
            I need help with a task
          </Link>
          <Link 
            href="/register" 
            className="bg-white text-slate-900 border-2 border-slate-200 px-8 py-4 rounded-full font-bold text-lg shadow-sm hover:border-indigo-300 hover:text-indigo-600 hover:-translate-y-1 hover:scale-105 transition-all duration-300"
          >
            I want to offer a skill
          </Link>
        </div>
      </div>
    </main>
  );
}