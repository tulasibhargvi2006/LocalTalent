import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-[calc(100vh-70px)] flex-col items-center justify-center p-6 text-center">
      <div className="max-w-2xl">
        <h1 className="text-5xl font-extrabold tracking-tight mb-6">
          Find Hidden Talent in Your Community
        </h1>
        <p className="text-xl text-gray-600 mb-10">
          LocalTalent connects you with skilled neighbors. Whether you need tailoring, repairs, cooking, or tutoring—find the right person right around the corner.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            href="/register" 
            className="bg-black text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-800 transition"
          >
            I want to offer a skill
          </Link>
          <Link 
            href="/requests/new" 
            className="border-2 border-black px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transition"
          >
            I need help with a task
          </Link>
        </div>
      </div>
    </main>
  );
}