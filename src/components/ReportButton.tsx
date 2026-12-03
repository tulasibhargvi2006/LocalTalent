'use client';

export default function ReportButton({ profileId }: { profileId: string }) {
  async function handleReport() {
    const reason = prompt("Why are you reporting this user? (e.g., Fake profile, inappropriate images)");
    if (reason) {
      const res = await fetch('/api/report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profileId, reason })
      });
      if (res.ok) alert("Report submitted. Our team will review this profile.");
      else alert("Failed to submit report. Are you logged in?");
    }
  }

  return (
    <button 
      onClick={handleReport}
      className="text-red-500 text-sm hover:underline"
    >
      ⚠ Report this profile
    </button>
  );
}