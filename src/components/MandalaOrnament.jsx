import React from "react";

/**
 * Lightweight inline SVG ornamental dividers and corner flourishes
 * for authentic Indian wedding invitation cards without external image latency.
 */

export function GoldDivider({ className = "" }) {
  return (
    <div className={`flex items-center justify-center gap-3 my-4 ${className}`}>
      <span className="h-[1px] flex-1 max-w-[90px] bg-gradient-to-r from-transparent to-royal-gold/70" />
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="text-royal-gold shrink-0"
      >
        <path
          d="M16 3L19.5 12.5L29 16L19.5 19.5L16 29L12.5 19.5L3 16L12.5 12.5L16 3Z"
          stroke="currentColor"
          strokeWidth="1.2"
          fill="rgba(212,175,55,0.18)"
        />
        <circle cx="16" cy="16" r="2.5" fill="currentColor" />
      </svg>
      <span className="h-[1px] flex-1 max-w-[90px] bg-gradient-to-l from-transparent to-royal-gold/70" />
    </div>
  );
}

export function KalashCrest({ className = "" }) {
  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`mx-auto text-royal-gold ${className}`}
    >
      {/* Outer mandala halo */}
      <circle
        cx="32"
        cy="32"
        r="28"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="3 3"
        opacity="0.6"
      />
      <circle
        cx="32"
        cy="32"
        r="23"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.35"
      />
      {/* Mango leaves & Coconut */}
      <path
        d="M32 13C28 16 27 21 32 24C37 21 36 16 32 13Z"
        fill="rgba(212,175,55,0.28)"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M24 22C21 19 18 20 19 24C21 26 24 26 26 25"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M40 22C43 19 46 20 45 24C43 26 40 26 38 25"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      {/* Sacred Kalash Pot */}
      <path
        d="M25 26H39L37 30C42 32 44 38 41 44C39 48 36 50 32 50C28 50 25 48 23 44C20 38 22 32 27 30L25 26Z"
        fill="rgba(212,175,55,0.2)"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Sacred Swastik / Tilak dot inside Kalash */}
      <circle cx="32" cy="39" r="2.2" fill="currentColor" />
      <path
        d="M25 50H39"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CornerFlourishes() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 left-2.5 h-5 w-5 border-t-2 border-l-2 border-royal-gold/75 rounded-tl-sm"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 right-2.5 h-5 w-5 border-t-2 border-r-2 border-royal-gold/75 rounded-tr-sm"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 left-2.5 h-5 w-5 border-b-2 border-l-2 border-royal-gold/75 rounded-bl-sm"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 right-2.5 h-5 w-5 border-b-2 border-r-2 border-royal-gold/75 rounded-br-sm"
      />
    </>
  );
}
