import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LocalTalent",
  description: "Find hidden talent in your community",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 text-gray-900`}>
        <nav className="border-b p-4 flex justify-between items-center bg-white sticky top-0 z-10 shadow-sm">
          <Link href="/" className="font-bold text-xl tracking-tight">
            Local<span className="text-blue-600">Talent</span>
          </Link>
          <div className="flex gap-4 text-sm font-medium items-center">
            <Link href="/login" className="hover:text-blue-600 transition">Log in</Link>
            <Link href="/register" className="bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800 transition">
              Sign Up
            </Link>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}