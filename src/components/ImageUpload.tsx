// src/components/ImageUpload.tsx
'use client';
import { useState } from 'react';

export default function ImageUpload({ onUploaded }: { onUploaded: (url: string) => void }) {
  const [busy, setBusy] = useState(false);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);

    try {
      // 1. Get signature from our API
      const sig = await fetch('/api/upload/sign', { method: 'POST' }).then(r => r.json());

      // 2. Upload directly to Cloudinary
      const fd = new FormData();
      fd.append('file', file);
      fd.append('api_key', sig.apiKey);
      fd.append('timestamp', sig.timestamp);
      fd.append('signature', sig.signature);
      fd.append('folder', sig.folder);

      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${sig.cloudName}/image/upload`,
        { method: 'POST', body: fd }
      ).then(r => r.json());

      onUploaded(res.secure_url);
    } catch (err) {
      alert('Upload failed. Check your Cloudinary keys in .env.local');
    } finally {
      setBusy(false);
    }
  }

  return (
    <label className="block cursor-pointer rounded-lg border-2 border-dashed p-6 text-center hover:bg-gray-50 transition">
      <input
        type="file" accept="image/*" className="hidden"
        onChange={handleFile} disabled={busy}
      />
      <span className="text-sm font-medium text-gray-600">
        {busy ? 'Uploading...' : '+ Add a photo of your work'}
      </span>
    </label>
  );
}