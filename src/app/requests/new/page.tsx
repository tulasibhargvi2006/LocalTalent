'use client';
import { useState } from 'react';

type MatchResult = {
  id: string;
  name: string;
  bio: string;
  category: string;
  skills: string[];
  avg_rating: number;
  distance_km: number;
  match_score: number;
  images: string | string[]; // Can be a JSON string from Postgres
};

export default function NewRequestPage() {
  const [form, setForm] = useState({
    title: '',
    details: '',
    category: 'design',
    budget: '',
  });
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<MatchResult[] | null>(null);
  const [error, setError] = useState('');

  async function handleFindTalent(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResults(null);

    try {
      // Get user's location
      const coords = await new Promise<{ lat: number; lng: number }>((resolve) => {
        navigator.geolocation.getCurrentPosition(
          (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
          () => resolve({ lat: 28.6139, lng: 77.2090 }) // Default: Delhi
        );
      });

      // Send to AI matching API
      const res = await fetch('/api/match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: `${form.title}. Category: ${form.category}. Details: ${form.details}`,
          lat: coords.lat,
          lng: coords.lng,
          radiusKm: 50,
          category: form.category,
        }),
      });

      const data = await res.json();
      
      if (!res.ok) throw new Error(data.error || 'Failed to find talent');
      
      setResults(data);
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-2xl p-6 mt-10">
      <h1 className="text-3xl font-bold mb-2">Post a Request</h1>
      <p className="text-gray-600 mb-8">
        Describe what you need help with. Our AI will find the best local talent for you.
      </p>

      {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}

      <form onSubmit={handleFindTalent} className="space-y-4 bg-white p-6 rounded-xl border shadow-sm">
        <div>
          <label className="block text-sm font-medium mb-1">What do you need?</label>
          <input
            type="text" required
            className="w-full border p-3 rounded-lg"
            placeholder="e.g. Design a wall"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Category</label>
          <select
            className="w-full border p-3 rounded-lg bg-white"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            <option value="design">Design</option>
            <option value="tailoring">Tailoring</option>
            <option value="repair">Repair</option>
            <option value="cooking">Cooking</option>
            <option value="tutoring">Tutoring</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Details</label>
          <textarea
            required rows={4}
            className="w-full border p-3 rounded-lg"
            placeholder="e.g. I need someone to paint a mural on my bedroom wall..."
            value={form.details}
            onChange={(e) => setForm({ ...form, details: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Budget (₹) - Optional</label>
          <input
            type="number"
            className="w-full border p-3 rounded-lg"
            placeholder="200"
            value={form.budget}
            onChange={(e) => setForm({ ...form, budget: e.target.value })}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-black text-white p-4 rounded-lg font-semibold hover:bg-gray-800 disabled:opacity-50"
        >
          {loading ? 'Searching for talent...' : 'Find Talent'}
        </button>
      </form>

      {/* --- LOADING SKELETONS --- */}
      {loading && (
        <div className="mt-10 space-y-4">
          <h2 className="text-2xl font-bold mb-4">Finding the best talent...</h2>
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white p-5 rounded-xl border shadow-sm flex gap-4 animate-pulse">
              <div className="w-16 h-16 bg-gray-200 rounded-md"></div>
              <div className="flex-1">
                <div className="h-5 bg-gray-200 rounded w-1/3 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/4"></div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* --- EMPTY STATE --- */}
      {!loading && results && results.length === 0 && (
        <div className="mt-10 text-center p-10 bg-gray-50 rounded-xl border border-dashed">
          <h3 className="text-xl font-bold text-gray-700 mb-2">No talent found nearby</h3>
          <p className="text-gray-500">Try describing your request differently or increasing the search radius.</p>
        </div>
      )}

      {/* --- RESULTS --- */}
      {!loading && results && results.length > 0 && (
        <div className="mt-10">
          <h2 className="text-2xl font-bold mb-4">Top Matches</h2>
          <div className="space-y-4">
            {results.map((provider) => (
              <div key={provider.id} className="bg-white p-5 rounded-xl border shadow-sm flex flex-col sm:flex-row gap-4 justify-between items-start">
                <div className="flex-1">
                  <h3 className="font-bold text-lg">{provider.name}</h3>
                  
                  {/* Safely parse images */}
                  {provider.images && (
                    <div className="flex gap-2 mb-3 overflow-x-auto py-2">
                      {(Array.isArray(provider.images) ? provider.images : JSON.parse(provider.images || '[]')).map((url: string, i: number) => (
                        <img key={i} src={url} alt="Work" className="h-16 w-16 object-cover rounded-md border" />
                      ))}
                    </div>
                  )}

                  <p className="text-gray-600 text-sm mb-2">{provider.bio}</p>
                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="bg-gray-100 px-2 py-1 rounded capitalize">{provider.category}</span>
                    {provider.skills.slice(0, 3).map((skill, i) => (
                      <span key={i} className="bg-blue-50 text-blue-700 px-2 py-1 rounded">{skill}</span>
                    ))}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-bold text-green-600">
                    {Math.round(provider.match_score * 100)}% Match
                  </div>
                  <div className="text-xs text-gray-500 mt-1">{provider.distance_km} km away</div>
                  <div className="text-xs text-yellow-600 mt-1">★ {provider.avg_rating.toFixed(1)}</div>
                  <a href={`/providers/${provider.id}`} className="mt-3 block text-sm text-blue-600 hover:underline">
                    View Profile →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}