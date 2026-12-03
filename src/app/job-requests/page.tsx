'use client';
import { useState, useEffect } from 'react';

export default function JobRequestsPage() {
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadRequests() {
    const res = await fetch('/api/job-requests');
    if (res.ok) {
      const data = await res.json();
      setRequests(data.received);
    }
    setLoading(false);
  }

  useEffect(() => {
    loadRequests();
  }, []);

  async function updateStatus(requestId: string, status: 'accepted' | 'declined') {
    if (!confirm(`Are you sure you want to mark this as ${status}?`)) return;
    
    const res = await fetch(`/api/job-requests/${requestId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });

    if (res.ok) {
      loadRequests(); 
    }
  }

  if (loading) return <div className="p-10 text-center">Loading...</div>;

  return (
    <main className="p-10 max-w-2xl mx-auto mt-10">
      <h1 className="text-3xl font-bold mb-6">Incoming Job Requests</h1>
      
      {requests.length === 0 ? (
        <p className="text-gray-500 bg-white p-6 rounded-xl border">You don't have any incoming job requests yet.</p>
      ) : (
        <div className="space-y-4">
          {requests.map(item => (
            <div key={item.request.id} className={`bg-white p-5 rounded-xl border shadow-sm ${
              item.request.status === 'accepted' ? 'border-green-300' : 
              item.request.status === 'declined' ? 'border-red-300 opacity-60' : ''
            }`}>
              <div className="flex justify-between items-start mb-2">
                <h2 className="font-bold text-lg">{item.request.title}</h2>
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                  item.request.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                  item.request.status === 'accepted' ? 'bg-green-100 text-green-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {item.request.status}
                </span>
              </div>
              
              <p className="text-gray-600 mb-3">{item.request.description}</p>
              
              <div className="bg-gray-50 p-3 rounded-lg border text-sm mb-4">
                <p><b>From:</b> {item.requesterName}</p>
                {item.request.budget && <p><b>Offered Budget:</b> ₹{item.request.budget}</p>}
              </div>

              {item.request.status === 'pending' && (
                <div className="flex gap-3">
                  <button 
                    onClick={() => updateStatus(item.request.id, 'accepted')}
                    className="flex-1 bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700"
                  >
                    Accept Job
                  </button>
                  <button 
                    onClick={() => updateStatus(item.request.id, 'declined')}
                    className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg font-semibold hover:bg-gray-300"
                  >
                    Decline
                  </button>
                </div>
              )}

              {item.request.status === 'accepted' && (
                <div className="mt-4 bg-green-50 border border-green-200 p-4 rounded-lg text-sm text-green-900">
                  <p className="font-bold mb-1">✅ Accepted! Contact the requester:</p>
                  <p>📧 {item.requesterEmail}</p>
                  {/* 👇 ADDED REQUESTER PHONE HERE */}
                  <p>📞 {item.requesterPhone ? item.requesterPhone : <span className="text-gray-500 italic">User did not provide a phone number</span>}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </main>
  );
}