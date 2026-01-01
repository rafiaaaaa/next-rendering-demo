import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Next.js Rendering Playground",
  description:
    "Technical demo showcasing SSR, SSG, ISR, and CSR in Next.js App Router",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`
          ${geistSans.variable}
          ${geistMono.variable}
          antialiased
          bg-gray-100
          text-gray-900
        `}
      >
        <header className="bg-white border-b">
          <nav className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
            <Link href="/" className="font-semibold text-lg">
              Rendering Playground
            </Link>
            <div className="flex gap-5 text-sm text-gray-600">
              <Link href="/blog">Blog</Link>
              <Link href="/news">News</Link>
              <Link href="/profile">Profile</Link>
              <Link href="/search">Search</Link>
            </div>
          </nav>
        </header>
        <main className="max-w-6xl mx-auto my-8 px-6 py-8 bg-slate-400/10 rounded-2xl shadow-sm min-h-[70vh] text-black">
          {children}
        </main>
        <footer className="text-sm text-gray-500 py-6 text-center">
          © {new Date().getFullYear()} Rafi Akmal — Next.js Technical Demo
        </footer>
      </body>
    </html>
  );
}
