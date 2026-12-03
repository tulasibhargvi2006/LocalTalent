'use client';
import { useState, useEffect } from 'react';

export default function SettingsPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    async function loadSettings() {
      const res = await fetch('/api/user/settings');
      if (res.ok) {
        const data = await res.json();
        setName(data.name || '');
        setPhone(data.phone || '');
        setEmail(data.email || '');
      }
      setLoading(false);
    }
    loadSettings();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMessage('');

    const res = await fetch('/api/user/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, phone }),
    });

    if (res.ok) {
      setMessage('Settings saved successfully!');
      // Optional: Refresh the page after 1.5 seconds to update the navbar name
      setTimeout(() => window.location.reload(), 1500);
    } else {
      setMessage('Failed to save settings.');
    }
    setSaving(false);
  }

  if (loading) return <div className="p-10 text-center">Loading settings...</div>;

  return (
    <main className="mx-auto max-w-lg p-6 mt-10">
      <div className="bg-white p-8 rounded-2xl border shadow-sm">
        <h1 className="text-3xl font-bold mb-2">Account Settings</h1>
        <p className="text-gray-500 mb-8 text-sm">Update your basic contact information.</p>

        {message && (
          <div className={`p-4 rounded-lg mb-6 text-sm font-medium ${message.includes('success') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">Email (Cannot be changed)</label>
            <input 
              disabled 
              value={email} 
              className="w-full border p-3 rounded-lg bg-gray-100 text-gray-500 cursor-not-allowed" 
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">Full Name</label>
            <input 
              required 
              value={name} 
              onChange={e => setName(e.target.value)} 
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
              placeholder="Your Name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">Phone Number</label>
            <input 
              value={phone} 
              onChange={e => setPhone(e.target.value)} 
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
              placeholder="e.g. 9876543210"
            />
            <p className="text-xs text-gray-500 mt-1">This is only shared with workers/users after a job is accepted.</p>
          </div>

          <button 
            type="submit" 
            disabled={saving} 
            className="w-full bg-black text-white p-3 rounded-lg font-semibold hover:bg-gray-800 disabled:opacity-50 mt-4"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </main>
  );
}