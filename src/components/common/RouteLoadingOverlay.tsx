'use client';

import React, { useEffect, useState, useRef, Suspense } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { TaxiPageLoader } from './TaxiPageLoader';

function RouteLoadingOverlayInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentRoute = `${pathname}?${searchParams?.toString() || ''}`;
  const prevRouteRef = useRef(currentRoute);

  const [isLoading, setIsLoading] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const loadingStartTimeRef = useRef<number>(0);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const minDisplayDuration = 450;

  useEffect(() => {
    if (prevRouteRef.current === currentRoute) return;
    prevRouteRef.current = currentRoute;

    if (!isLoading) return;

    const elapsed = Date.now() - loadingStartTimeRef.current;
    const remainingTime = Math.max(0, minDisplayDuration - elapsed);

    const fadeTimer = setTimeout(() => {
      setIsFadingOut(true);
      hideTimerRef.current = setTimeout(() => {
        setIsLoading(false);
        setIsFadingOut(false);
      }, 280);
    }, remainingTime);

    return () => {
      clearTimeout(fadeTimer);
      if (hideTimerRef.current) {
        clearTimeout(hideTimerRef.current);
        hideTimerRef.current = null;
      }
    };
  }, [currentRoute, isLoading]);

  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a') as HTMLAnchorElement | null;

      if (!anchor) return;

      const href = anchor.getAttribute('href');
      const targetAttr = anchor.getAttribute('target');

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

  useEffect(() => {
    if (!isLoading) return;
    let innerTimer: ReturnType<typeof setTimeout> | null = null;
    const safetyTimeout = setTimeout(() => {
      setIsFadingOut(true);
      innerTimer = setTimeout(() => {
        setIsLoading(false);
        setIsFadingOut(false);
      }, 280);
    }, 5000);

    return () => {
      clearTimeout(safetyTimeout);
      if (innerTimer) clearTimeout(innerTimer);
    };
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
