import Link from 'next/link';

export default function ProvidersPage() {
  return (
    <main className="p-10 text-center mt-20">
      <h1 className="text-3xl font-bold mb-4">Find a Provider</h1>
      <p className="text-gray-600 mb-6">Please use the search page to find local talent.</p>
      <Link href="/requests/new" className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800">
        Go to Search
      </Link>
    </main>
  );
}