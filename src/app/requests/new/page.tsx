
// 'use client';
// import { useState } from 'react';

// type MatchResult = {
//   id: string;
//   name: string;
//   bio: string;
//   category: string;
//   skills: string[];
//   avg_rating: number;
//   distance_km: number;
//   match_score: number;
//   images: string | string[]; 
// };

// export default function NewRequestPage() {
//   const [form, setForm] = useState({
//     title: '',
//     details: '',
//     category: 'beauty',
//     budget: '',
//   });
//   const [loading, setLoading] = useState(false);
//   const [results, setResults] = useState<MatchResult[] | null>(null);
//   const [error, setError] = useState('');

//   async function handleFindTalent(e: React.FormEvent) {
//     e.preventDefault();
//     setLoading(true);
//     setError('');
//     setResults(null);

//     try {
//       const coords = await new Promise<{ lat: number; lng: number }>((resolve) => {
//         navigator.geolocation.getCurrentPosition(
//           (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
//           () => resolve({ lat: 28.6139, lng: 77.2090 }) 
//         );
//       });

//       const res = await fetch('/api/match', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           text: `${form.title}. Category: ${form.category}. Details: ${form.details}`,
//           lat: coords.lat,
//           lng: coords.lng,
//           radiusKm: 50000,
//           category: form.category,
//         }),
//       });

//       const data = await res.json();
//       if (!res.ok) throw new Error(data.error || 'Failed to find talent');
//       setResults(data);
//     } catch (err: any) {
//       setError(err.message || 'Something went wrong');
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <main className="min-h-screen bg-[#F8F9FC] relative pb-20">
//       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-gradient-to-b from-indigo-100/60 to-transparent blur-3xl pointer-events-none" />

//       <div className="relative max-w-3xl mx-auto px-4 pt-16">
//         {/* Animated Header */}
//         <div className="text-center mb-12 animate-fade-in-up">
//           <h1 className="text-4xl md:text-5xl font-extrabold text-[#111827] tracking-tight mb-4">
//             Discover Local <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-fuchsia-600">Talent</span>
//           </h1>
//           <p className="text-lg text-slate-500 font-medium max-w-xl mx-auto">
//             Describe exactly what you need. Our AI will instantly connect you with the perfect professional in your area.
//           </p>
//         </div>

//         {error && (
//           <div className="bg-rose-50 border border-rose-200 text-rose-700 p-4 rounded-2xl mb-8 font-medium shadow-sm flex items-center gap-3 animate-fade-in-up">
//             <span>⚠️</span> {error}
//           </div>
//         )}

//         {/* Animated Form Card */}
//         <form onSubmit={handleFindTalent} className="bg-white/80 backdrop-blur-2xl p-8 rounded-[2rem] border border-white shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] space-y-5 animate-fade-in-up delay-100">
          
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//             <div>
//               <label className="block text-sm font-bold text-slate-700 mb-2">What do you need?</label>
//               <input
//                 type="text" required
//                 className="w-full bg-slate-50 border border-slate-200 p-4 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400 font-medium hover:border-indigo-300"
//                 placeholder="e.g. Party Makeup"
//                 value={form.title}
//                 onChange={(e) => setForm({ ...form, title: e.target.value })}
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-bold text-slate-700 mb-2">Category</label>
//               <select
//                 className="w-full bg-slate-50 border border-slate-200 p-4 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all font-medium appearance-none hover:border-indigo-300"
//                 value={form.category}
//                 onChange={(e) => setForm({ ...form, category: e.target.value })}
//               >
//                 <option value="design">Design</option>
//                 <option value="tailoring">Tailoring</option>
//                 <option value="repair">Repair</option>
//                 <option value="cooking">Cooking</option>
//                 <option value="tutoring">Tutoring</option>
//                 <option value="beauty">Beauty</option>
//                 <option value="other">Other</option>
//               </select>
//             </div>
//           </div>

//           <div>
//             <label className="block text-sm font-bold text-slate-700 mb-2">Details</label>
//             <textarea
//               required rows={3}
//               className="w-full bg-slate-50 border border-slate-200 p-4 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400 font-medium resize-none hover:border-indigo-300"
//               placeholder="I need a makeup artist for a wedding next Saturday..."
//               value={form.details}
//               onChange={(e) => setForm({ ...form, details: e.target.value })}
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-bold text-slate-700 mb-2">Budget (₹) - Optional</label>
//             <input
//               type="number"
//               className="w-full bg-slate-50 border border-slate-200 p-4 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400 font-medium hover:border-indigo-300"
//               placeholder="e.g. 2000"
//               value={form.budget}
//               onChange={(e) => setForm({ ...form, budget: e.target.value })}
//             />
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full bg-[#111827] text-white p-4 rounded-xl font-bold text-lg shadow-xl shadow-slate-900/20 hover:bg-indigo-600 hover:-translate-y-1 disabled:opacity-50 disabled:hover:translate-y-0 transition-all duration-300 flex justify-center items-center gap-2 relative overflow-hidden group"
//           >
//             {/* Button Shine Effect */}
//             <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shine_1s_ease-in-out]"></span>
            
//             {loading ? (
//               <>
//                 <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
//                 Scanning Community...
//               </>
//             ) : (
//               <>✨ Find Talent</>
//             )}
//           </button>
//         </form>

//         {/* Results Header */}
//         {!loading && results && results.length > 0 && (
//           <div className="mt-12 animate-fade-in-up">
//             <h2 className="text-2xl font-bold mb-6 text-slate-800 flex items-center gap-2">
//               <span className="w-2 h-6 bg-indigo-500 rounded-full inline-block animate-pulse"></span>
//               Top Matches for You
//             </h2>
//           </div>
//         )}

//         {/* Animated Result Cards */}
//         <div className="mt-6 space-y-4">
//           {!loading && results && results.map((provider, index) => (
//             <div 
//               key={provider.id} 
//               // Apply staggered animation delay based on index
//               className={`group bg-white p-6 rounded-3xl border border-slate-100 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-15px_rgba(79,70,229,0.15)] hover:border-indigo-200 transition-all duration-300 flex flex-col sm:flex-row gap-6 justify-between items-start animate-fade-in-up delay-${Math.min((index + 1) * 100, 500)}`}
//             >
//               <div className="flex-1">
//                 <div className="flex items-center gap-3 mb-2">
//                   <h3 className="font-bold text-xl text-slate-900 group-hover:text-indigo-600 transition-colors">{provider.name}</h3>
//                   <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider group-hover:bg-indigo-100 transition-colors">{provider.category}</span>
//                 </div>
                
//                 {provider.images && (
//                   <div className="flex gap-2 mb-4 overflow-x-auto py-2">
//                     {(Array.isArray(provider.images) ? provider.images : JSON.parse(provider.images || '[]')).map((url: string, i: number) => (
//                       <img key={i} src={url} alt="Work" className="h-16 w-16 object-cover rounded-xl border border-slate-100 shadow-sm group-hover:scale-110 transition-transform duration-300" />
//                     ))}
//                   </div>
//                 )}

//                 <p className="text-slate-500 text-sm mb-4 line-clamp-2 leading-relaxed">{provider.bio}</p>
//               </div>
              
//               <div className="text-right shrink-0 flex flex-col items-end bg-slate-50/50 p-4 rounded-2xl w-full sm:w-auto group-hover:bg-indigo-50/50 transition-colors">
//                 <div className="bg-emerald-100 text-emerald-800 px-3 py-1.5 rounded-full text-sm font-extrabold mb-3 flex items-center gap-1 shadow-sm transform group-hover:scale-105 transition-transform">
//                   ✨ {Math.round(provider.match_score * 100)}% Match
//                 </div>
//                 <div className="text-sm font-medium text-slate-500 flex items-center gap-1">
//                   📍 {provider.distance_km} km away
//                 </div>
//                 <div className="text-sm font-bold text-amber-500 mt-1 flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-md">
//                   ★ {provider.avg_rating.toFixed(1)}
//                 </div>
//                 <a href={`/providers/${provider.id}`} className="mt-4 bg-[#111827] text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-indigo-600 transition-all w-full text-center hover:shadow-lg hover:shadow-indigo-500/30">
//                   View Profile
//                 </a>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </main>
//   );
// }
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
  images: string | string[]; 
};

export default function NewRequestPage() {
  const [form, setForm] = useState({
    title: '',
    details: '',
    category: 'beauty',
    budget: '',
    city: '', // 👈 Added city field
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
      let lat = 28.6139; // Default: Delhi
      let lng = 77.2090;

      // 1. If user typed a city, find its coordinates using OpenStreetMap (Free)
      if (form.city.trim()) {
        const geoRes = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(form.city)}`);
        const geoData = await geoRes.json();
        
        if (geoData && geoData.length > 0) {
          lat = parseFloat(geoData[0].lat);
          lng = parseFloat(geoData[0].lon);
        } else {
          setError(`Could not find location: "${form.city}". Please try a different city name.`);
          setLoading(false);
          return;
        }
      } else {
        // 2. If no city typed, try to use the browser's GPS
        try {
          const coords = await new Promise<{ lat: number; lng: number }>((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(
              (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
              (err) => reject(err),
              { timeout: 5000 } // Wait 5 seconds before failing
            );
          });
          lat = coords.lat;
          lng = coords.lng;
        } catch (geoError) {
          console.log("GPS blocked or failed. Using default location.");
          // Falls back to Delhi silently, or you can alert the user
        }
      }

      // 3. Search the database
      const res = await fetch('/api/match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: `${form.title}. Category: ${form.category}. Details: ${form.details}`,
          lat: lat,
          lng: lng,
          radiusKm: 100, // Increased radius to 100km to be safe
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
    <main className="min-h-screen bg-[#F8F9FC] relative pb-20">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-gradient-to-b from-indigo-100/60 to-transparent blur-3xl pointer-events-none" />

      <div className="relative max-w-3xl mx-auto px-4 pt-16">
        {/* Animated Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#111827] tracking-tight mb-4">
            Discover Local <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-fuchsia-600">Talent</span>
          </h1>
          <p className="text-lg text-slate-500 font-medium max-w-xl mx-auto">
            Describe exactly what you need. Our AI will instantly connect you with the perfect professional in your area.
          </p>
        </div>

        {error && (
          <div className="bg-rose-50 border border-rose-200 text-rose-700 p-4 rounded-2xl mb-8 font-medium shadow-sm flex items-center gap-3 animate-fade-in-up">
            <span>⚠️</span> {error}
          </div>
        )}

        {/* Animated Form Card */}
        <form onSubmit={handleFindTalent} className="bg-white/80 backdrop-blur-2xl p-8 rounded-[2rem] border border-white shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] space-y-5 animate-fade-in-up delay-100">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">What do you need?</label>
              <input
                type="text" required
                className="w-full bg-slate-50 border border-slate-200 p-4 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400 font-medium hover:border-indigo-300"
                placeholder="e.g. Party Makeup"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Category</label>
                            <select
                className="w-full bg-slate-50 border border-slate-200 p-4 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all font-medium appearance-none hover:border-indigo-300"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                <option value="">All Categories (AI Search)</option>
                <option value="tailoring">Tailoring</option>
                <option value="repair">Repair</option>
                <option value="cooking">Cooking</option>
                <option value="tutoring">Tutoring</option>
                <option value="design">Design</option>
                <option value="drawing">Drawing</option>
                <option value="beauty">Beauty</option>
                <option value="carpentry">Carpentry</option>
                <option value="cleaning">Cleaning</option>
                <option value="driving">Driving</option>
                <option value="plumbing">Plumbing</option>
                <option value="electrical">Electrical</option>
                <option value="painting">Painting</option>
                <option value="gardening">Gardening</option>
                <option value="photography">Photography</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          {/* 👇 NEW CITY INPUT FIELD */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">City / Area (Optional)</label>
              <input
                type="text"
                className="w-full bg-slate-50 border border-slate-200 p-4 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400 font-medium hover:border-indigo-300"
                placeholder="e.g. Amalapuram (Leave blank for GPS)"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
              />
            </div>
            
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Budget (₹) - Optional</label>
              <input
                type="number"
                className="w-full bg-slate-50 border border-slate-200 p-4 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400 font-medium hover:border-indigo-300"
                placeholder="e.g. 2000"
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Details</label>
            <textarea
              required rows={3}
              className="w-full bg-slate-50 border border-slate-200 p-4 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400 font-medium resize-none hover:border-indigo-300"
              placeholder="I need a makeup artist for a wedding next Saturday..."
              value={form.details}
              onChange={(e) => setForm({ ...form, details: e.target.value })}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#111827] text-white p-4 rounded-xl font-bold text-lg shadow-xl shadow-slate-900/20 hover:bg-indigo-600 hover:-translate-y-1 disabled:opacity-50 disabled:hover:translate-y-0 transition-all duration-300 flex justify-center items-center gap-2 relative overflow-hidden group"
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shine_1s_ease-in-out]"></span>
            
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                Scanning Community...
              </>
            ) : (
              <>✨ Find Talent</>
            )}
          </button>
        </form>

        {/* Results Header */}
        {!loading && results && results.length > 0 && (
          <div className="mt-12 animate-fade-in-up">
            <h2 className="text-2xl font-bold mb-6 text-slate-800 flex items-center gap-2">
              <span className="w-2 h-6 bg-indigo-500 rounded-full inline-block animate-pulse"></span>
              Top Matches for You
            </h2>
          </div>
        )}

        {/* Animated Result Cards */}
        <div className="mt-6 space-y-4">
          {!loading && results && results.map((provider, index) => (
            <div 
              key={provider.id} 
              className={`group bg-white p-6 rounded-3xl border border-slate-100 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-15px_rgba(79,70,229,0.15)] hover:border-indigo-200 transition-all duration-300 flex flex-col sm:flex-row gap-6 justify-between items-start animate-fade-in-up delay-${Math.min((index + 1) * 100, 500)}`}
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-bold text-xl text-slate-900 group-hover:text-indigo-600 transition-colors">{provider.name}</h3>
                  <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider group-hover:bg-indigo-100 transition-colors">{provider.category}</span>
                </div>
                
                {provider.images && (
                  <div className="flex gap-2 mb-4 overflow-x-auto py-2">
                    {(Array.isArray(provider.images) ? provider.images : JSON.parse(provider.images || '[]')).map((url: string, i: number) => (
                      <img key={i} src={url} alt="Work" className="h-16 w-16 object-cover rounded-xl border border-slate-100 shadow-sm group-hover:scale-110 transition-transform duration-300" />
                    ))}
                  </div>
                )}

                <p className="text-slate-500 text-sm mb-4 line-clamp-2 leading-relaxed">{provider.bio}</p>
              </div>
              
              <div className="text-right shrink-0 flex flex-col items-end bg-slate-50/50 p-4 rounded-2xl w-full sm:w-auto group-hover:bg-indigo-50/50 transition-colors">
                <div className="bg-emerald-100 text-emerald-800 px-3 py-1.5 rounded-full text-sm font-extrabold mb-3 flex items-center gap-1 shadow-sm transform group-hover:scale-105 transition-transform">
                  ✨ {Math.round(provider.match_score * 100)}% Match
                </div>
                <div className="text-sm font-medium text-slate-500 flex items-center gap-1">
                  📍 {provider.distance_km} km away
                </div>
                <div className="text-sm font-bold text-amber-500 mt-1 flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-md">
                  ★ {provider.avg_rating.toFixed(1)}
                </div>
                <a href={`/providers/${provider.id}`} className="mt-4 bg-[#111827] text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-indigo-600 transition-all w-full text-center hover:shadow-lg hover:shadow-indigo-500/30">
                  View Profile
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}