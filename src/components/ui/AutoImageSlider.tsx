'use client';

import React, { useEffect, useState } from 'react';

interface AutoImageSliderProps {
  images: string[];
  alt: string;
  className?: string;
  intervalMs?: number;
}

export function AutoImageSlider({
  images,
  alt,
  className = 'w-full h-full object-cover',
  intervalMs = 3000,
}: AutoImageSliderProps) {
  const [index, setIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => {
        setPrevIndex(prev);
        return (prev + 1) % images.length;
      });
    }, intervalMs);
    return () => clearInterval(timer);
  }, [images.length, intervalMs]);

  return (
    <div className="relative w-full h-full overflow-hidden">
      {images.map((src, i) => {
        const isCurrent = i === index;
        const isPrevious = i === prevIndex && prevIndex !== index;
        return (
          <img
            key={`${src}-${i}`}
            src={src}
            alt={alt}
            loading="eager"
            decoding="async"
            className={`${className} absolute inset-0 transition-opacity duration-700 ${
              isCurrent
                ? 'opacity-100 z-10'
                : isPrevious
                  ? 'opacity-100 z-0'
                  : 'opacity-0 z-0 pointer-events-none'
            }`}
          />
        );
      })}
    </div>
  );
}
