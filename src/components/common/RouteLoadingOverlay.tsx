'use client';

import React, { useEffect, useState, useRef, Suspense } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { TaxiPageLoader } from './TaxiPageLoader';

function RouteLoadingOverlayInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const loadingStartTimeRef = useRef<number>(0);
  const minDisplayDuration = 450; // ms minimum to prevent abrupt flashing

  // Watch for route completion
  useEffect(() => {
    if (isLoading) {
      const elapsed = Date.now() - loadingStartTimeRef.current;
      const remainingTime = Math.max(0, minDisplayDuration - elapsed);

      const fadeTimer = setTimeout(() => {
        setIsFadingOut(true);
        const hideTimer = setTimeout(() => {
          setIsLoading(false);
          setIsFadingOut(false);
        }, 280); // matches transition-opacity duration
        return () => clearTimeout(hideTimer);
      }, remainingTime);

      return () => clearTimeout(fadeTimer);
    }
  }, [pathname, searchParams]);

  // Intercept navigation link clicks
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      // Find closest anchor
      const target = e.target as HTMLElement;
      const anchor = target.closest('a') as HTMLAnchorElement | null;

      if (!anchor) return;

      const href = anchor.getAttribute('href');
      const targetAttr = anchor.getAttribute('target');

      // Skip non-links, external links, anchor hash links, new tabs, and modifier keys
      if (
        !href ||
        href.startsWith('#') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        href.startsWith('https://wa.me') ||
        targetAttr === '_blank' ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      // Check if it's an internal route
      try {
        const url = new URL(anchor.href, window.location.href);
        const isInternal = url.origin === window.location.origin;
        const isDifferentPage = url.pathname !== window.location.pathname || url.search !== window.location.search;

        if (isInternal && isDifferentPage) {
          loadingStartTimeRef.current = Date.now();
          setIsFadingOut(false);
          setIsLoading(true);
        }
      } catch {
        // Ignore invalid URLs
      }
    };

    const handlePopState = () => {
      loadingStartTimeRef.current = Date.now();
      setIsFadingOut(false);
      setIsLoading(true);
    };

    document.addEventListener('click', handleAnchorClick, { capture: true });
    window.addEventListener('popstate', handlePopState);

    return () => {
      document.removeEventListener('click', handleAnchorClick, { capture: true });
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  // Safety fallback: if navigation takes too long or errors out, clear after 5s
  useEffect(() => {
    if (isLoading) {
      const safetyTimeout = setTimeout(() => {
        setIsFadingOut(true);
        setTimeout(() => {
          setIsLoading(false);
          setIsFadingOut(false);
        }, 280);
      }, 5000);

      return () => clearTimeout(safetyTimeout);
    }
  }, [isLoading]);

  if (!isLoading) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] pointer-events-auto transition-opacity duration-300 ${
        isFadingOut ? 'opacity-0' : 'opacity-100'
      }`}
      aria-hidden={!isLoading}
    >
      <TaxiPageLoader message="Heading to destination..." showSkeleton={false} />
    </div>
  );
}

export function RouteLoadingOverlay() {
  return (
    <Suspense fallback={null}>
      <RouteLoadingOverlayInner />
    </Suspense>
  );
}

