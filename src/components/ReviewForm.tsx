'use client';
import { useState } from 'react';

export default function ReviewForm({ profileId }: { profileId: string }) {
  const [name, setName] = useState('');
  const [rating, setRating] = useState('5');
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);

    const res = await fetch('/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ profileId, reviewerName: name, rating, comment }),
    });

    if (res.ok) {
      setSubmitted(true);
      // Refresh the page to show the new rating and review
      setTimeout(() => window.location.reload(), 1000);
    } else {
      alert('Failed to submit review. Please try again.');
      setIsSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="bg-green-50 text-green-700 p-6 rounded-xl border border-green-200 text-center">
        <p className="font-bold text-lg mb-1">Thank you!</p>
        <p>Your review has been submitted successfully.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-gray-50 p-6 rounded-xl border mt-8 space-y-4">
      <h3 className="font-bold text-xl mb-2">Leave a Review</h3>
      <p className="text-sm text-gray-500 mb-4">Did you hire this person? Let others know how it went!</p>
      
      <div>
        <label className="block text-sm font-medium mb-1">Your Name</label>
        <input 
          required 
          placeholder="e.g. Jane Doe" 
          className="w-full border p-3 rounded-lg bg-white" 
          value={name} 
          onChange={e => setName(e.target.value)} 
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Rating</label>
        <select 
          className="w-full border p-3 rounded-lg bg-white" 
          value={rating} 
          onChange={e => setRating(e.target.value)}
        >
          <option value="5">★★★★★ - Excellent</option>
          <option value="4">★★★★☆ - Good</option>
          <option value="3">★★★☆☆ - Average</option>
          <option value="2">★★☆☆☆ - Poor</option>
          <option value="1">★☆☆☆☆ - Terrible</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Comment</label>
        <textarea 
          required 
          placeholder="How was their work quality, punctuality, and communication?" 
          className="w-full border p-3 rounded-lg bg-white" 
          rows={3} 
          value={comment} 
          onChange={e => setComment(e.target.value)} 
        />
      </div>

      <button 
        type="submit" 
        disabled={isSubmitting} 
        className="w-full bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 disabled:opacity-50"
      >
        {isSubmitting ? 'Submitting...' : 'Submit Review'}
      </button>
    </form>
  );
}