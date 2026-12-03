'use client';
import { useState } from 'react';

export default function SendRequestModal({ providerId, providerName }: { providerId: string, providerName: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [budget, setBudget] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    const res = await fetch('/api/job-requests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ providerId, title, description, budget }),
    });

    if (res.ok) {
      setSuccess(true);
    } else {
      const err = await res.json();
      alert(err.error || 'Failed to send request');
    }
    setLoading(false);
  }

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="w-full bg-black text-white px-6 py-4 rounded-xl font-bold text-lg hover:bg-gray-800 transition shadow-md"
      >
        📩 Send Job Request to {providerName}
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl">
            {success ? (
              <div className="text-center py-8">
                <h2 className="text-2xl font-bold text-green-600 mb-2">Request Sent!</h2>
                <p className="text-gray-600 mb-6">{providerName} will review your request and get back to you.</p>
                <button onClick={() => setIsOpen(false)} className="bg-black text-white px-6 py-2 rounded-lg">
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold">Hire {providerName}</h2>
                  <button type="button" onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-black text-xl">✕</button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">What do you need?</label>
                    <input required className="w-full border p-3 rounded-lg" value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g., Tailor a blouse" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Details</label>
                    <textarea required rows={3} className="w-full border p-3 rounded-lg" value={description} onChange={e => setDescription(e.target.value)} placeholder="I need this done by next week..." />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Budget (₹) - Optional</label>
                    <input type="number" className="w-full border p-3 rounded-lg" value={budget} onChange={e => setBudget(e.target.value)} placeholder="500" />
                  </div>

                  <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50">
                    {loading ? 'Sending...' : 'Submit Request'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}