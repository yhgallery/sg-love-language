import React from 'react';

interface GalleryCrestLogoProps {
  compact?: boolean;
}

export const GalleryCrestLogo: React.FC<GalleryCrestLogoProps> = ({ compact = false }) => {
  return (
    <div className="inline-flex items-center gap-3 sm:gap-3.5 text-left">
      {/* Typographic Architectural Crest Emblem */}
      <div
        className={`relative shrink-0 flex items-center justify-center border border-[#231F1A] bg-[#FCF9F2] ${
          compact ? 'w-11 h-11 rounded-lg' : 'w-13 h-13 sm:w-14 sm:h-14 rounded-xl'
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 64 64"
          className={compact ? 'w-9 h-9' : 'w-11 h-11'}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Inner engraved border */}
          <rect
            x="4"
            y="4"
            width="56"
            height="56"
            rx="6"
            stroke="#C87D32"
            strokeWidth="1.2"
            strokeDasharray="2 2"
          />
          {/* Sun / Meridian Arc */}
          <circle cx="32" cy="23" r="8" fill="#D9A441" fillOpacity="0.35" stroke="#C87D32" strokeWidth="1.4" />
          {/* Symmetrical City Archway & Shophouse Gables */}
          <path
            d="M14 48V29L21 23L28 29V48"
            stroke="#1F5E5B"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M36 48V29L43 23L50 29V48"
            stroke="#1F5E5B"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Central Civic Gallery Arch */}
          <path
            d="M25 48V34C25 30.134 28.134 27 32 27C35.866 27 39 30.134 39 34V48"
            fill="#B84A39"
            fillOpacity="0.18"
            stroke="#231F1A"
            strokeWidth="1.8"
          />
          {/* Baseline Plinth */}
          <line x1="10" y1="48" x2="54" y2="48" stroke="#231F1A" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="15" y1="52" x2="49" y2="52" stroke="#1F5E5B" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </div>

      <div className="min-w-0">
        <p className="font-serif font-semibold tracking-tight text-[#231F1A] text-base sm:text-lg leading-tight">
          Singapore City Gallery
        </p>
        <p className="text-[11px] sm:text-xs text-[#5C5347] tracking-wide mt-0.5 leading-snug">
          Presented by Urban Redevelopment Authority (URA)
        </p>
      </div>
    </div>
  );
};
