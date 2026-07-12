import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main id="main-content" className="flex min-h-screen items-center justify-center bg-[#031d31] px-6 text-center text-white">
      <div>
        <p className="text-sm font-black uppercase tracking-[0.25em] text-[#f2b544]">404 · Route not found</p>
        <h1 className="mt-5 text-5xl font-black uppercase tracking-[-0.04em] sm:text-7xl">Let&apos;s get you back on track.</h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-white/70">The page you were looking for has moved or does not exist.</p>
        <Link href="/" className="mt-9 inline-flex min-h-14 items-center rounded-full bg-[#f2b544] px-8 text-sm font-black uppercase tracking-[0.08em] text-[#052b48]">Return home</Link>
      </div>
    </main>
  );
}
