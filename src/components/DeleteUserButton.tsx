'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function DeleteUserButton({ userId }: { userId: string }) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    if (!confirm('WARNING: Are you sure you want to permanently delete this user?')) return;
    
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/admin/users?id=${userId}`, { method: 'DELETE' });
      
      if (res.ok) {
        router.refresh();
      } else {
        const text = await res.text();
        try {
          const data = JSON.parse(text);
          alert(`Failed to delete user: ${data.error}`);
        } catch {
          alert(`Server error (${res.status}). Check VS Code terminal for details.`);
        }
      }
    } catch (error) {
      alert('Network error. Check VS Code terminal.');
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <button 
      onClick={handleDelete} 
      disabled={isDeleting} 
      className="bg-rose-50 text-rose-600 hover:bg-rose-100 px-4 py-2 rounded-xl text-sm font-bold transition-colors disabled:opacity-50"
    >
      {isDeleting ? 'Deleting...' : 'Delete'}
    </button>
  );
}