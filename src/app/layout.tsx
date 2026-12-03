import type { Metadata,Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Suspense } from 'react';
import NavbarWrapper from '@/components/NavbarWrapper';

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LocalTalent",
  description: "Find hidden talent in your community",
  manifest: "/manifest.json", // 👈 Add this
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "LocalTalent",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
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
          
          {/* 👈 Wrapped in Suspense with a loading skeleton fallback */}
          <Suspense fallback={<div className="h-8 w-24 bg-gray-200 animate-pulse rounded-md" />}>
            <NavbarWrapper />
          </Suspense>
        </nav>
        {children}
      </body>
    </html>
  );
}