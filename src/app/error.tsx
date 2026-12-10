'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    void error;
  }, [error]);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 py-24 text-center bg-[#f2f7f6] text-[#0b2a35]">
      <div className="w-16 h-16 rounded-2xl bg-[#f5a300] flex items-center justify-center mb-6 shadow-md shadow-[#f5a300]/25">
        <span className="font-serif font-black text-2xl text-[#2a1c00]">500</span>
      </div>
      <h1 className="font-serif font-extrabold text-3xl sm:text-4xl mb-3 text-[#0b2a35]">
        Something Went Wrong
      </h1>
      <p className="text-[#5b6b70] max-w-md mb-8 text-base">
        An unexpected interruption occurred while loading this page. Please try again or reach our 24/7 dispatch desk directly.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => reset()}
          className="btn-main rounded-xl px-6 py-3 text-sm font-extrabold uppercase tracking-wider cursor-pointer"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="rounded-xl px-6 py-3 text-sm font-bold border border-[#d5e2e1] bg-white text-[#0b2a35] hover:border-[#13606b] transition-colors"
        >
          Return to Homepage
        </Link>
      </div>
    </div>
  );
}

