import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The requested page could not be found on Shrinika Travels.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 py-24 text-center bg-[#f2f7f6] text-[#0b2a35]">
      <div className="w-16 h-16 rounded-2xl bg-[#f5a300] flex items-center justify-center mb-6 shadow-md shadow-[#f5a300]/25">
        <span className="font-serif font-black text-2xl text-[#2a1c00]">404</span>
      </div>
      <h1 className="font-serif font-extrabold text-3xl sm:text-4xl mb-3 text-[#0b2a35]">
        Destination Not Found
      </h1>
      <p className="text-[#5b6b70] max-w-md mb-8 text-base">
        The route or page you are looking for has taken a detour or does not exist. Let us get you back on track.
      </p>
      <Link
        href="/"
        className="btn-main rounded-xl px-6 py-3 text-sm font-extrabold uppercase tracking-wider inline-flex items-center gap-2"
      >
        <span>Return to Homepage &rarr;</span>
      </Link>
    </div>
  );
}
