'use client';
import { useState, useEffect } from 'react';
import ImageUpload from '@/components/ImageUpload';

const CATEGORIES = ["tailoring", "repair", "cooking", "tutoring", "design", "beauty", "carpentry", "cleaning", "driving", "other"];

export default function ProfileDashboard() {
  const [profile, setProfile] = useState<any>(null);
  const [images, setImages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Form states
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
    async function loadData() {
      const res = await fetch('/api/profile');
      if (res.ok) {
        const data = await res.json();
        setProfile(data);
      }
      const imgRes = await fetch('/api/profile/images');
      if (imgRes.ok) setImages(await imgRes.json());
      setLoading(false);
    }
    loadData();
  }, []);

  async function handleCreateProfile(e: React.FormEvent) {
    e.preventDefault();
    setIsCreating(true);

    const finalCategory = category === 'other' ? customCategory : category;

    const coords = await new Promise<{ lat: number; lng: number }>((resolve) => {
      navigator.geolocation.getCurrentPosition(
        (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => resolve({ lat: 28.6139, lng: 77.2090 })
      );
    });

    const res = await fetch('/api/profile', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        category: finalCategory, 
        bio, 
        city, 
        age: parseInt(age) || null, 
        gender, 
        phone, 
        experienceYears: parseInt(experienceYears) || null,
        ...coords,
        images: uploadedUrls 
      }),
    });

    if (res.ok) {
      const data = await res.json();
      setProfile(data);
      const imgRes = await fetch('/api/profile/images');
      if (imgRes.ok) setImages(await imgRes.json());
    } else {
      const errData = await res.json();
      alert(`Failed to create profile: ${errData.error}`);
    }
    setIsCreating(false);
  }

  async function handleDeleteImage(imageId: string) {
    if (!confirm('Are you sure you want to delete this image?')) return;
    setImages(images.filter(img => img.id !== imageId));
    await fetch(`/api/profile/images?id=${imageId}`, { method: 'DELETE' });
  }

  function handleTempUpload(url: string) {
    if (!url) return;
    setUploadedUrls([...uploadedUrls, url]);
  }

  if (loading) return <div className="p-10 text-center">Loading...</div>;

  return (
    <main className="mx-auto max-w-2xl p-6 mt-10">
      <h1 className="text-3xl font-bold mb-6">My Worker Profile</h1>

      {!profile ? (
        <form onSubmit={handleCreateProfile} className="bg-white p-6 rounded-xl border shadow-sm space-y-4">
          <div className="bg-blue-50 text-blue-800 p-4 rounded-lg mb-4 text-sm">
            Create your profile to start getting matched with local requests.
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Age</label>
              <input type="number" className="w-full border p-3 rounded-lg" value={age} onChange={e => setAge(e.target.value)} placeholder="e.g. 28" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Gender</label>
              <select className="w-full border p-3 rounded-lg bg-white" value={gender} onChange={e => setGender(e.target.value)}>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Phone Number</label>
            <input type="text" className="w-full border p-3 rounded-lg" value={phone} onChange={e => setPhone(e.target.value)} placeholder="e.g. 9876543210" />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <select className="w-full border p-3 rounded-lg bg-white capitalize" value={category} onChange={e => setCategory(e.target.value)}>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {category === 'other' && (
            <div>
              <label className="block text-sm font-medium mb-1">Specify Category</label>
              <input required className="w-full border p-3 rounded-lg" value={customCategory} onChange={e => setCustomCategory(e.target.value)} placeholder="e.g. Plumbing" />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-1">Years of Experience</label>
            <input type="number" className="w-full border p-3 rounded-lg" value={experienceYears} onChange={e => setExperienceYears(e.target.value)} placeholder="e.g. 8" />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Describe your skills</label>
            <textarea required rows={4} className="w-full border p-3 rounded-lg" value={bio} onChange={e => setBio(e.target.value)} placeholder="e.g. I do plumbing. I have 8 years experience." />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">City / Area</label>
            <input required className="w-full border p-3 rounded-lg" value={city} onChange={e => setCity(e.target.value)} placeholder="e.g. Amalapuram" />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Portfolio Images (Optional)</label>
            <ImageUpload onUploaded={handleTempUpload} />
            {uploadedUrls.length > 0 && (
              <div className="flex gap-2 mt-3">
                {uploadedUrls.map((url, i) => (
                  <img key={i} src={url} className="h-16 w-16 object-cover rounded-md border" />
                ))}
              </div>
            )}
          </div>

          <button type="submit" disabled={isCreating} className="w-full bg-black text-white p-3 rounded-lg font-semibold disabled:opacity-50">
            {isCreating ? 'Saving Profile...' : 'Create Profile'}
          </button>
        </form>
      ) : (
        <>
          <div className="bg-white p-6 rounded-xl border shadow-sm mb-8">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="font-bold text-2xl capitalize">{profile.category}</h2>
                <p className="text-gray-500 text-sm">{profile.city || 'Location set'}</p>
              </div>
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">Active</span>
            </div>
            
            <div className="flex gap-4 text-sm text-gray-600 mb-4">
              {profile.age && <span>Age: {profile.age}</span>}
              {profile.gender && <span className="capitalize">Gender: {profile.gender}</span>}
              {profile.experienceYears && <span>Experience: {profile.experienceYears} years</span>}
              {profile.phone && <span>Phone: {profile.phone}</span>}
            </div>

            <p className="text-gray-700 mb-4">{profile.bio}</p>
          </div>

          <div className="bg-white p-6 rounded-xl border shadow-sm">
            <h2 className="text-xl font-bold mb-2">My Portfolio</h2>
            {images.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
                {images.map((img) => (
                  <div key={img.id} className="relative group">
                    <img src={img.url} alt="Work" className="w-full h-32 object-cover rounded-lg border" />
                    <button onClick={() => handleDeleteImage(img.id)} className="absolute top-2 right-2 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition shadow">✕</button>
                  </div>
                ))}
              </div>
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
                setImages([...images, saved]);
              }
            }} />
          </div>
        </>
      )}
    </main>
  );
}