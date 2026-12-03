'use client';
import { useState, useEffect } from 'react';

export default function MyRequestsPage() {
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadRequests() {
    const res = await fetch('/api/job-requests');
    if (res.ok) {
      const data = await res.json();
      setRequests(data.sent);
    }
    setLoading(false);
  }

  useEffect(() => {
    loadRequests();
  }, []);

  async function markAsCompleted(requestId: string) {
    if (!confirm('Are you sure you want to mark this job as completed? This will unlock the ability to leave a review.')) return;
    
    const res = await fetch(`/api/job-requests/${requestId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'completed' }),
    });

    if (res.ok) {
      loadRequests();
    }
  }

  if (loading) return <div className="p-10 text-center">Loading...</div>;

  return (
    <main className="p-10 max-w-2xl mx-auto mt-10">
      <h1 className="text-3xl font-bold mb-6">My Sent Requests</h1>
      
      {requests.length === 0 ? (
        <p className="text-gray-500 bg-white p-6 rounded-xl border">You haven't requested any jobs yet.</p>
      ) : (
        <div className="space-y-4">
          {requests.map(item => (
            <div key={item.request.id} className="bg-white p-5 rounded-xl border shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <h2 className="font-bold text-lg">{item.request.title}</h2>
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                  item.request.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                  item.request.status === 'accepted' ? 'bg-blue-100 text-blue-700' :
                  item.request.status === 'completed' ? 'bg-green-100 text-green-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {item.request.status}
                </span>
              </div>
              <p className="text-gray-600 mb-2">{item.request.description}</p>
              
              <div className="mt-4 bg-gray-50 border border-gray-200 p-4 rounded-lg text-sm text-gray-800">
                <p className="font-bold mb-1">Worker Contact Details:</p>
                <p><b>{item.workerName}</b></p>
                <p>📧 {item.workerEmail}</p>
                <p>📞 {item.workerPhone ? item.workerPhone : 'Not provided'}</p>
                {item.workerCity && <p>📍 {item.workerCity}</p>}
              </div>

              {/* MARK AS COMPLETED BUTTON */}
              {item.request.status === 'accepted' && (
                <button 
                  onClick={() => markAsCompleted(item.request.id)}
                  className="mt-4 w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700"
                >
                  ✅ Mark Job as Completed
                </button>
              )}

              {item.request.status === 'completed' && (
                <div className="mt-4 bg-green-50 text-green-800 p-4 rounded-lg text-sm text-center font-medium">
                  Job completed! You can now <a href={`/providers/${item.request.providerId}`} className="underline font-bold">leave a review</a> for {item.workerName}.
                </div>
              )}

              <div className="text-sm text-gray-500 border-t pt-2 mt-4">
                {item.request.budget && <p><b>Your Budget:</b> ₹{item.request.budget}</p>}
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}