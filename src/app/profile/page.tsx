'use client';
import { useState, useEffect } from 'react';
import ImageUpload from '@/components/ImageUpload';
import { useRouter } from 'next/navigation';

// 👇 UPDATED CATEGORIES LIST
const CATEGORIES = [
  "tailoring", 
  "repair", 
  "cooking", 
  "tutoring", 
  "design", 
  "drawing", 
  "beauty", 
  "carpentry", 
  "cleaning", 
  "driving", 
  "plumbing", 
  "electrical", 
  "painting", 
  "gardening", 
  "photography", 
  "other"
];

const ADMIN_EMAIL = '24B11DS038@adityauniversity.in';

export default function ProfileDashboard() {
  const router = useRouter();
  
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  // Form states
  const [name, setName] = useState("");
  const [category, setCategory] = useState("tailoring");
  const [customCategory, setCustomCategory] = useState("");
  const [bio, setBio] = useState("");
  const [city, setCity] = useState(""); 
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("male");
  const [phone, setPhone] = useState("");
  const [experienceYears, setExperienceYears] = useState("");
  
  const [uploadedUrls, setUploadedUrls] = useState<string[]>([]);
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    async function checkAuthAndLoad() {
      const sessionRes = await fetch('/api/auth/session');
      const sessionData = await sessionRes.json();
      
      if (sessionData?.user?.email === ADMIN_EMAIL) {
        router.push('/admin');
        return; 
      }

      const res = await fetch('/api/profile');
      if (res.ok) {
        const data = await res.json();
        if (data) {
          setProfile(data);
          setName(data.name || '');
          setCategory(CATEGORIES.includes(data.category) ? data.category : 'other');
          if (!CATEGORIES.includes(data.category)) setCustomCategory(data.category);
          setBio(data.bio || '');
          setCity(data.city || ''); 
          setAge(data.age?.toString() || '');
          setGender(data.gender || 'male');
          setPhone(data.phone || '');
          setExperienceYears(data.experienceYears?.toString() || '');
        }
      }
      
      setLoading(false);
      setIsCheckingAuth(false);
    }
    checkAuthAndLoad();
  }, [router]);

  async function handleCreateProfile(e: React.FormEvent) {
    e.preventDefault();
    setIsCreating(true);

    const finalCategory = category === 'other' ? customCategory : category;

    let lat = 28.6139; // Default Delhi
    let lng = 77.2090;

    if (city.trim()) {
      try {
        const geoRes = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(city)}`);
        const geoData = await geoRes.json();
        if (geoData && geoData.length > 0) {
          lat = parseFloat(geoData[0].lat);
          lng = parseFloat(geoData[0].lon);
        }
      } catch (error) {
        console.log("Failed to fetch city coordinates, using default.");
      }
    }

    const res = await fetch('/api/profile', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        name,
        category: finalCategory, 
        bio, 
        city, 
        age: parseInt(age) || null, 
        gender, 
        phone, 
        experienceYears: parseInt(experienceYears) || null,
        lat,
        lng,
        images: uploadedUrls 
      }),
    });

    if (res.ok) {
      const updatedRes = await fetch('/api/profile');
      if (updatedRes.ok) setProfile(await updatedRes.json());
    } else {
      const errData = await res.json();
      alert(`Failed to save profile: ${errData.error}`);
    }
    setIsCreating(false);
  }

  async function handleDeleteImage(imageId: string) {
    if (!confirm('Are you sure you want to delete this image?')) return;
    const updatedImages = profile.images.filter((img: any) => img.id !== imageId);
    setProfile({ ...profile, images: updatedImages });
    await fetch(`/api/profile/images?id=${imageId}`, { method: 'DELETE' });
  }

  function handleTempUpload(url: string) {
    if (!url) return;
    setUploadedUrls([...uploadedUrls, url]);
  }

  if (isCheckingAuth || loading) {
    return <div className="p-10 text-center font-medium text-slate-500">Loading dashboard...</div>;
  }

  return (
    <main className="max-w-3xl mx-auto px-4 py-10 pb-20 animate-fade-in-up">
      
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">
            {profile ? `Dashboard` : 'Create Your Profile'}
          </h1>
          <p className="text-slate-500 font-medium mt-1">
            {profile ? `Welcome back, ${profile.name}` : 'Start offering your skills today'}
          </p>
        </div>
        {profile && (
          <button 
            onClick={() => setProfile(null)} 
            className="bg-white border border-slate-200 text-slate-700 px-5 py-2.5 rounded-xl font-bold hover:bg-slate-50 transition shadow-sm flex items-center gap-2"
          >
            ✎ Edit Profile
          </button>
        )}
      </div>

      {!profile ? (
        <form onSubmit={handleCreateProfile} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] space-y-6">
          <div className="bg-indigo-50 text-indigo-800 p-4 rounded-xl mb-4 text-sm font-medium">
            Fill out the details below to get matched with local requests.
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Your Name</label>
            <input required className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Divya Sri" />
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Age</label>
              <input type="number" className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all" value={age} onChange={e => setAge(e.target.value)} placeholder="e.g. 28" />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Gender</label>
              <select className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all appearance-none" value={gender} onChange={e => setGender(e.target.value)}>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
            <input type="text" className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all" value={phone} onChange={e => setPhone(e.target.value)} placeholder="e.g. 9876543210" />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Category</label>
            <select className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all capitalize appearance-none" value={category} onChange={e => setCategory(e.target.value)}>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {category === 'other' && (
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Specify Category</label>
              <input required className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all" value={customCategory} onChange={e => setCustomCategory(e.target.value)} placeholder="e.g. Plumbing" />
            </div>
          )}

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Years of Experience</label>
            <input type="number" className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all" value={experienceYears} onChange={e => setExperienceYears(e.target.value)} placeholder="e.g. 8" />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Describe your skills</label>
            <textarea required rows={4} className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none" value={bio} onChange={e => setBio(e.target.value)} placeholder="e.g. I do plumbing. I have 8 years experience." />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">City / Area (Crucial for accurate distance)</label>
            <input required className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all" value={city} onChange={e => setCity(e.target.value)} placeholder="e.g. Amalapuram" />
            <p className="text-xs text-slate-500 mt-1">Please type your exact city or town name so clients know your real distance.</p>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Portfolio Images (Optional)</label>
            <ImageUpload onUploaded={handleTempUpload} />
            {uploadedUrls.length > 0 && (
              <div className="flex gap-2 mt-3">
                {uploadedUrls.map((url, i) => (
                  <img key={i} src={url} className="h-20 w-20 object-cover rounded-xl border border-slate-200 shadow-sm" />
                ))}
              </div>
            )}
          </div>

          <button type="submit" disabled={isCreating} className="w-full bg-indigo-600 text-white p-4 rounded-xl font-bold text-lg shadow-lg shadow-indigo-500/30 hover:bg-indigo-700 disabled:opacity-50 transition-all">
            {isCreating ? 'Saving Profile...' : 'Save & Go Live'}
          </button>
        </form>
      ) : (
        <div className="space-y-8">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] overflow-hidden">
            <div className="h-32 bg-gradient-to-r from-indigo-500 to-fuchsia-500 relative">
              <div className="absolute -bottom-10 left-8">
                <div className="w-24 h-24 bg-white rounded-2xl shadow-lg border-4 border-white flex items-center justify-center text-4xl font-bold text-indigo-600">
                  {profile.name.charAt(0)}
                </div>
              </div>
              <span className="absolute top-4 right-4 bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded-full text-sm font-bold border border-white/30 flex items-center gap-1">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span> Active
              </span>
            </div>
            
            <div className="pt-14 pb-8 px-8">
              <div className="flex justify-between items-end mb-4">
                <div>
                  <h2 className="text-3xl font-extrabold text-slate-900">{profile.name}</h2>
                  <p className="text-indigo-600 font-bold capitalize text-lg">{profile.category} • {profile.city || 'Location set'}</p>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-3 mb-6">
                {profile.age && <span className="bg-slate-100 text-slate-700 px-4 py-1.5 rounded-lg text-sm font-semibold">Age: {profile.age}</span>}
                {profile.gender && <span className="bg-slate-100 text-slate-700 px-4 py-1.5 rounded-lg text-sm font-semibold capitalize">Gender: {profile.gender}</span>}
                {profile.experienceYears && <span className="bg-slate-100 text-slate-700 px-4 py-1.5 rounded-lg text-sm font-semibold">{profile.experienceYears} Years Exp.</span>}
                {profile.phone && <span className="bg-slate-100 text-slate-700 px-4 py-1.5 rounded-lg text-sm font-semibold">📞 {profile.phone}</span>}
              </div>

              <p className="text-slate-600 leading-relaxed max-w-2xl">{profile.bio}</p>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)]">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <span className="w-2 h-6 bg-fuchsia-500 rounded-full"></span> My Portfolio
              </h2>
            </div>
            
            {profile.images && profile.images.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
                {profile.images.map((img: any) => (
                  <div key={img.id} className="relative group rounded-2xl overflow-hidden border border-slate-200">
                    <img src={img.url} alt="Work" className="w-full h-40 object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button onClick={() => handleDeleteImage(img.id)} className="bg-rose-500 text-white p-2 rounded-full hover:bg-rose-600 hover:scale-110 transition-all shadow-lg">✕</button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-slate-500 text-sm mb-6 italic">No images yet. Upload your work to stand out!</p>
            )}
            
            <ImageUpload onUploaded={async (url) => {
              if (!url) return;
              const res = await fetch('/api/profile/images', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ url }),
              });
              if (res.ok) {
                const saved = await res.json();
                setProfile({ ...profile, images: [...profile.images, saved] });
              }
            }} />
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)]">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 mb-6">
              <span className="w-2 h-6 bg-amber-400 rounded-full"></span> My Reviews ({profile.reviews?.length || 0})
            </h2>
            
            {(!profile.reviews || profile.reviews.length === 0) ? (
              <p className="text-slate-500 italic">You don't have any reviews yet. Complete jobs to get reviews!</p>
            ) : (
              <div className="space-y-4">
                {profile.reviews.map((review: any) => (
                  <div key={review.id} className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                    <div className="flex justify-between items-center mb-2">
                      <p className="font-bold text-slate-800">{review.reviewerName}</p>
                      <div className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs font-bold">★ {review.rating}.0</div>
                    </div>
                    <p className="text-slate-600 text-sm leading-relaxed">{review.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}