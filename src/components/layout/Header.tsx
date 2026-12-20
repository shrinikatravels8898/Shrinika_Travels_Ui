'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { cn } from '../../lib/utils';
import { Phone, MessageCircle } from 'lucide-react';

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'Packages', path: '/packages' },
  { name: 'Homestays', path: '/homestays' },
  { name: 'Fleet', path: '/fleet' },
  { name: 'Contact', path: '/contact' },
];

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 35);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(Math.max(y / docHeight, 0), 1) : 0;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300 text-white",
          isScrolled
            ? "bg-[#0b2a35]/95 backdrop-blur-md shadow-[0_10px_30px_-12px_rgba(0,19,26,0.8)] border-b border-[#245462]/60"
            : "bg-[#0b2a35]/40 backdrop-blur-sm"
        )}
      >
        <div
          className={cn(
            "flex items-center justify-between gap-4 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-300 flex-nowrap",
            isScrolled ? "py-2.5" : "py-4"
          )}
        >
          <Link
            href="/"
            className="flex items-center gap-2.5 group shrink-0 whitespace-nowrap"
            aria-label="Shrinika Travels and Tour Circuits"
          >
            <div
              className={cn(
                "rounded-xl overflow-hidden flex items-center justify-center transition-all duration-300 group-hover:scale-105 shrink-0 shadow-md border border-white/80 bg-white p-0.5",
                isScrolled ? "w-[34px] h-[34px]" : "w-[40px] h-[40px]"
              )}
            >
              <img
                src="/apple-touch-icon.png"
                alt="Shrinika Travels Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col text-left">
              <b className="block font-serif font-extrabold text-[19px] leading-tight text-white tracking-tight whitespace-nowrap">
                Shrinika
              </b>
              <small
                className={cn(
                  "block text-[11px] text-[#9fc3c8] transition-all duration-300 overflow-hidden font-medium whitespace-nowrap",
                  isScrolled ? "max-h-0 opacity-0 m-0" : "max-h-4 opacity-100"
                )}
              >
                Travels &amp; Tour Circuits
              </small>
            </div>
          </Link>

          <nav
            aria-label="Main"
            className="hidden lg:flex items-center gap-1 xl:gap-2 font-medium text-[14px] xl:text-[15px] whitespace-nowrap shrink-0"
          >
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.name}
                  href={link.path}
                  className={cn(
                    "relative px-2.5 xl:px-3 py-1.5 text-[#cfe3e4] rounded-lg transition-colors hover:text-white whitespace-nowrap shrink-0 group",
                    isActive && "text-white font-bold"
                  )}
                >
                  <span className="whitespace-nowrap">{link.name}</span>
                  <span
                    className={cn(
                      "absolute left-2.5 right-2.5 bottom-0 h-[2px] bg-[#f5a300] transition-transform duration-300 origin-left",
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0 whitespace-nowrap">
            <a
              href="https://wa.me/917353837847?text=Hello%20Shrinika%20Travels,%20I%20would%20like%20to%20book%20a%20cab.%20Please%20share%20the%20details%20and%20pricing."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-main rounded-xl px-5 py-2.5 text-[14px] font-extrabold text-[#2a1c00] shadow-md flex items-center justify-center whitespace-nowrap shrink-0 cursor-pointer active:scale-95"
            >
              <span className="whitespace-nowrap">Book a cab</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden btn-ghost w-10 h-10 p-0 rounded-xl flex items-center justify-center shrink-0"
              aria-label="Open menu"
              aria-expanded={mobileMenuOpen}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              >
                {mobileMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 8h16M4 16h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        <div
          className={cn(
            "absolute left-0 bottom-0 h-[3px] bg-[#f5a300] origin-left transition-opacity duration-300",
            isScrolled ? "opacity-100" : "opacity-0"
          )}
          style={{
            width: "100%",
            transform: `scaleX(${scrollProgress})`,
          }}
        />
      </header>

      <div
        aria-hidden={!mobileMenuOpen}
        className={cn(
          "lg:hidden fixed inset-x-0 top-0 z-40 bg-[#0b2a35]/98 backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(.2,.8,.2,1)] pt-24 px-6 pb-8 shadow-2xl border-b border-[#245462]",
          mobileMenuOpen ? "translate-y-0 visible pointer-events-auto" : "-translate-y-full invisible pointer-events-none"
        )}
      >
        <div className="flex flex-col space-y-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className="py-3 px-2 font-serif text-[19px] font-bold text-white border-b border-[#245462]/60 hover:text-[#f5a300] transition-colors whitespace-nowrap"
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 flex flex-col gap-3">
            <a
              href="tel:+917353837847"
              onClick={() => setMobileMenuOpen(false)}
              className="py-3 px-4 rounded-xl btn-ghost text-white text-center font-bold text-sm flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#f5a300]" />
              <span>Call +91 73538 37847</span>
            </a>
            <a
              href="https://wa.me/917353837847?text=Hello%20Shrinika%20Travels,%20I%20would%20like%20to%20book%20a%20cab."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="py-3 px-4 rounded-xl btn-ghost text-white text-center font-bold text-sm flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#34d399]" />
              <span>WhatsApp Us</span>
            </a>
            <a
              href="https://wa.me/917353837847?text=Hello%20Shrinika%20Travels,%20I%20would%20like%20to%20book%20a%20cab.%20Please%20share%20the%20details%20and%20pricing."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="py-3 px-4 rounded-xl btn-main text-[#2a1c00] text-center font-black text-sm uppercase tracking-wider whitespace-nowrap"
            >
              Book a Cab &rarr;
            </a>
          </div>
        </div>
      </div>
    </>
  );
};
