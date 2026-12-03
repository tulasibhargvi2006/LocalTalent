import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Suspense } from 'react';
import NavbarWrapper from '@/components/NavbarWrapper';

const outfit = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LocalTalent | Find Hidden Talent",
  description: "Find hidden talent in your community",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${outfit.className} bg-slate-50 text-slate-900 selection:bg-indigo-100 selection:text-indigo-900`}>
        <nav className="sticky top-0 z-50 backdrop-blur-lg bg-white/70 border-b border-slate-200/50 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
            <Link href="/" className="font-bold text-2xl tracking-tight flex items-center gap-2">
              <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                LocalTalent
              </span>
            </Link>
            <Suspense fallback={<div className="h-8 w-24 bg-slate-200 animate-pulse rounded-full" />}>
              <NavbarWrapper />
            </Suspense>
          </div>
        </nav>
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </body>
    </html>
  );
}