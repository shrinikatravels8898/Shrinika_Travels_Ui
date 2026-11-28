'use client';

import React from 'react';

interface TaxiPageLoaderProps {
  message?: string;
  showSkeleton?: boolean;
}

export const TaxiPageLoader: React.FC<TaxiPageLoaderProps> = ({
  message = "Connecting you to your coastal journey...",
  showSkeleton = true,
}) => {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading page content"
      className="min-h-screen w-full bg-[#0b2a35] text-[#cfe3e4] flex flex-col justify-between overflow-hidden select-none relative"
    >
      {/* Background Ambience Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(19,96,107,0.35)_0,transparent_70%)] pointer-events-none" />

      {/* Top Branding Bar */}
      <div className="relative z-10 max-w-[1240px] w-full mx-auto px-6 pt-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl overflow-hidden flex items-center justify-center shadow-md shadow-[#f5a300]/20 border border-white/80 bg-white p-0.5 shrink-0">
            <img
              src="/apple-touch-icon.png"
              alt="Shrinika Travels Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <span className="font-serif font-black text-xl text-white tracking-tight block leading-tight">
              Shrinika
            </span>
            <span className="text-[11px] text-[#9fc3c8] font-medium block">
              Travels &amp; Tour Circuits
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-[#9fc3c8]">
          <span className="w-2 h-2 rounded-full bg-[#34d399] animate-ping" />
          <span className="hidden sm:inline">24/7 Murudeshwar Travel Desk</span>
        </div>
      </div>

      {/* Main Central Stage: Taxi Driving Animation & Route */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-8">
        <div className="w-full max-w-[580px] flex flex-col items-center">
          {/* Animated SVG Travel Stage */}
          <div className="w-full relative h-[180px] sm:h-[200px] overflow-hidden">
            <svg
              className="w-full h-full"
              viewBox="0 0 540 180"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                {/* Headlight beam gradient */}
                <linearGradient id="headlightBeam" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#f5a300" stopOpacity="0.45" />
                  <stop offset="40%" stopColor="#f5a300" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#f5a300" stopOpacity="0" />
                </linearGradient>

                {/* Road surface gradient */}
                <linearGradient id="roadSurface" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0f4552" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#081e26" stopOpacity="0.95" />
                </linearGradient>
              </defs>

              {/* Distant gentle route curve */}
              <path
                d="M 40 70 Q 180 20 320 65 T 500 50"
                stroke="#13606b"
                strokeWidth="2.5"
                strokeDasharray="6 8"
                opacity="0.5"
              />

              {/* Destination Location Pin */}
              <g className="pin-bounce" transform="translate(480, 40)">
                <ellipse cx="0" cy="18" rx="8" ry="3" fill="#000" opacity="0.3" />
                <path
                  d="M 0 -18 C -7 -18 -12 -13 -12 -6 C -12 4 0 16 0 16 C 0 16 12 4 12 -6 C 12 -13 7 -18 0 -18 Z"
                  fill="#f5a300"
                />
                <circle cx="0" cy="-6" r="4.5" fill="#0b2a35" />
                {/* Pin beacon ring */}
                <circle cx="0" cy="-6" r="8" stroke="#f5a300" strokeWidth="1.5" opacity="0.4" className="animate-ping" />
              </g>

              {/* Road Surface */}
              <rect x="0" y="115" width="540" height="65" fill="url(#roadSurface)" />
              <line x1="0" y1="115" x2="540" y2="115" stroke="#245462" strokeWidth="2" />
              <line x1="0" y1="178" x2="540" y2="178" stroke="#081e26" strokeWidth="2" />

              {/* Animated Road Dash Lane Markers */}
              <line
                x1="0"
                y1="148"
                x2="540"
                y2="148"
                stroke="#f5a300"
                strokeWidth="3.5"
                strokeLinecap="round"
                className="road-lines"
                opacity="0.85"
              />

              {/* Animated Cruising Taxi */}
              <g className="taxi-drive-across">
                {/* Headlight cone of light projected forward */}
                <polygon
                  points="162,118 290,100 290,146 162,130"
                  fill="url(#headlightBeam)"
                />

                {/* Taxi Chassis with subtle vertical suspension bounce */}
                <g className="taxi-chassis" transform="translate(0, 72)">
                  {/* Car Ground Shadow */}
                  <ellipse cx="86" cy="62" rx="76" ry="7" fill="#00131a" opacity="0.6" />

                  {/* Car Body (Stylized aerodynamic yellow sedan) */}
                  <path
                    d="M 12 42 L 24 24 Q 30 18 42 17 L 64 2 Q 70 -2 80 -2 L 118 -2 Q 128 -2 136 7 L 152 23 L 168 29 Q 176 32 176 42 L 176 52 L 8 52 L 8 46 Q 8 43 12 42 Z"
                    fill="#f5a300"
                  />

                  {/* Dark Windows */}
                  <path
                    d="M 68 5 L 115 5 Q 122 5 127 12 L 138 23 L 48 23 L 64 8 Q 65 6 68 5 Z"
                    fill="#0b2a35"
                    stroke="#f8c65d"
                    strokeWidth="1.5"
                  />
                  {/* Window Pillar */}
                  <path d="M 94 6 L 94 23" stroke="#f8c65d" strokeWidth="1.5" />

                  {/* Illuminated Taxi Roof Sign */}
                  <rect x="80" y="-12" width="30" height="9" rx="3" fill="#f5a300" />
                  <rect x="86" y="-17" width="18" height="6" rx="2" fill="#fff5d0" />
                  <text
                    x="95"
                    y="-13"
                    textAnchor="middle"
                    fill="#0b2a35"
                    fontSize="5"
                    fontWeight="900"
                    fontFamily="sans-serif"
                  >
                    TAXI
                  </text>

                  {/* Body Trim Line */}
                  <path d="M 14 39 L 170 39" stroke="#ffe2a0" strokeWidth="2.5" opacity="0.8" />

                  {/* Front Headlight (Bright Xenon Warm) */}
                  <rect x="168" y="36" width="8" height="6" rx="2" fill="#fffbe6" />
                  {/* Rear Taillight (Red) */}
                  <rect x="8" y="36" width="6" height="6" rx="1.5" fill="#ef4444" />

                  {/* Front & Rear Wheels with Spinning Rims */}
                  <g fill="#071b22" stroke="#7d9a9d" strokeWidth="2.5">
                    <circle className="wheel-spin" cx="44" cy="52" r="12" />
                    <circle className="wheel-spin" cx="140" cy="52" r="12" />
                  </g>
                  {/* Center Hubcap Rims */}
                  <g fill="#d7e4e3">
                    <circle cx="44" cy="52" r="4" />
                    <circle cx="140" cy="52" r="4" />
                  </g>
                </g>
              </g>
            </svg>
          </div>

          {/* Status Message */}
          <div className="text-center mt-3">
            <h3 className="font-serif font-bold text-lg text-white mb-1 tracking-tight">
              {message}
            </h3>
            <p className="text-xs text-[#9fc3c8] max-w-sm mx-auto">
              Confirming routes, calculating verified fares, and preparing your cab.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Skeleton Placeholders matching actual layout */}
      {showSkeleton && (
        <div className="relative z-10 max-w-[1100px] w-full mx-auto px-6 pb-8 pt-2 opacity-65">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            {/* Left Hero Skeleton Preview */}
            <div className="md:col-span-7 space-y-3">
              <div className="h-4 w-44 rounded-full shimmer-teal" />
              <div className="h-8 w-5/6 rounded-xl shimmer-teal" />
              <div className="h-8 w-4/6 rounded-xl shimmer-teal" />
              <div className="h-4 w-full rounded-md shimmer-teal mt-2" />
              <div className="h-4 w-3/4 rounded-md shimmer-teal" />
              <div className="flex gap-4 pt-2">
                <div className="h-9 w-28 rounded-lg shimmer-teal" />
                <div className="h-9 w-28 rounded-lg shimmer-teal" />
              </div>
            </div>

            {/* Right Booking Form Skeleton Preview */}
            <div className="md:col-span-5 bg-[#10333f]/70 border border-[#245462] rounded-2xl p-5 space-y-3 shadow-xl backdrop-blur-sm">
              <div className="h-5 w-32 rounded shimmer-teal" />
              <div className="h-3 w-48 rounded shimmer-teal" />
              <div className="h-9 w-full rounded-xl shimmer-teal mt-2" />
              <div className="grid grid-cols-2 gap-2">
                <div className="h-9 rounded-xl shimmer-teal" />
                <div className="h-9 rounded-xl shimmer-teal" />
              </div>
              <div className="h-10 w-full rounded-xl bg-[#f5a300]/40 animate-pulse mt-2" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

