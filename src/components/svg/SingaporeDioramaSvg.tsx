import React from 'react';

export const SingaporeDioramaSvg: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <svg
      viewBox="0 0 640 430"
      className={`w-full h-auto select-none ${className}`}
      role="img"
      aria-label="Symmetrical printmaking diorama of Singapore featuring Marina skyline, Peranakan shophouses, HDB void decks, heritage rain trees, MRT viaduct, and coastal waves framed in a vintage postage stamp"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Subtle woodcut hatching pattern */}
        <pattern id="dioramaHatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="#231F1A" strokeWidth="0.6" strokeOpacity="0.12" />
        </pattern>
        <pattern id="tealHatch" width="5" height="5" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="5" y2="0" stroke="#1F5E5B" strokeWidth="0.7" strokeOpacity="0.18" />
        </pattern>
        {/* Perforated postage stamp mask */}
        <clipPath id="innerPlateClip">
          <rect x="28" y="28" width="584" height="374" rx="8" />
        </clipPath>
      </defs>

      {/* Outer Stamp Shadow */}
      <rect x="12" y="14" width="620" height="410" rx="6" fill="#D9CDB8" />

      {/* Postage Stamp Body with Perforated Edge */}
      <path
        d="
          M 18 8
          L 622 8
          C 626 8 630 12 630 16
          L 630 412
          C 630 416 626 420 622 420
          L 18 420
          C 14 420 10 416 10 412
          L 10 16
          C 10 12 14 8 18 8 Z
        "
        fill="#FCF9F2"
        stroke="#231F1A"
        strokeWidth="2"
      />

      {/* Stamp Perforation Dots Along Perimeter */}
      <g fill="#F7F2E7" stroke="#231F1A" strokeWidth="1">
        {Array.from({ length: 24 }).map((_, i) => (
          <React.Fragment key={`top-bot-${i}`}>
            <circle cx={34 + i * 24.8} cy="8" r="4.2" />
            <circle cx={34 + i * 24.8} cy="420" r="4.2" />
          </React.Fragment>
        ))}
        {Array.from({ length: 16 }).map((_, i) => (
          <React.Fragment key={`left-right-${i}`}>
            <circle cx="10" cy={30 + i * 24.5} r="4.2" />
            <circle cx="630" cy={30 + i * 24.5} r="4.2" />
          </React.Fragment>
        ))}
      </g>

      {/* Engraved Double Inner Border */}
      <rect x="22" y="22" width="596" height="384" rx="10" fill="none" stroke="#231F1A" strokeWidth="1.6" />
      <rect x="28" y="28" width="584" height="372" rx="8" fill="#F5ECD9" stroke="#C87D32" strokeWidth="1.2" />

      {/* Main Clipped Diorama Scene */}
      <g clipPath="url(#innerPlateClip)">
        {/* Warm Sky Gradient Band */}
        <rect x="28" y="28" width="584" height="240" fill="#F4E7CC" />
        <rect x="28" y="28" width="584" height="120" fill="#EAD6B0" fillOpacity="0.45" />

        {/* Radiating Printmaking Sun & Meridian Rings */}
        <circle cx="320" cy="142" r="96" fill="#D9A441" fillOpacity="0.22" />
        <circle cx="320" cy="142" r="68" fill="#D9A441" fillOpacity="0.42" stroke="#C87D32" strokeWidth="1.4" />
        <circle cx="320" cy="142" r="46" fill="#E6B85C" stroke="#231F1A" strokeWidth="1.4" />
        {/* Engraved Sunburst Rays */}
        <g stroke="#C87D32" strokeWidth="1.1" strokeOpacity="0.65">
          <line x1="320" y1="36" x2="320" y2="58" />
          <line x1="252" y1="54" x2="266" y2="72" />
          <line x1="388" y1="54" x2="374" y2="72" />
          <line x1="205" y1="92" x2="225" y2="104" />
          <line x1="435" y1="92" x2="415" y2="104" />
        </g>

        {/* Symmetrical Clouds (Woodcut Layer) */}
        <g fill="#FCF9F2" stroke="#231F1A" strokeWidth="1.2">
          <path d="M72 95 H156 C156 84 146 77 135 79 C130 68 114 66 105 75 C94 71 80 79 81 89 C76 89 72 91 72 95 Z" />
          <path d="M568 95 H484 C484 84 494 77 505 79 C510 68 526 66 535 75 C546 71 560 79 559 89 C564 89 568 91 568 95 Z" />
          <path d="M168 64 H222 C222 57 215 53 208 54 C203 46 191 46 186 53 C178 52 170 57 168 64 Z" opacity="0.85" />
          <path d="M472 64 H418 C418 57 425 53 432 54 C437 46 449 46 454 53 C462 52 470 57 472 64 Z" opacity="0.85" />
        </g>

        {/* Distant Marina Bay Skyline Silhouette (Symmetrical Frame) */}
        <g fill="#1F5E5B" fillOpacity="0.22" stroke="#1F5E5B" strokeWidth="1.2">
          {/* Left & Right Skyline Towers */}
          <rect x="198" y="132" width="22" height="128" />
          <rect x="420" y="132" width="22" height="128" />
          <rect x="224" y="114" width="20" height="146" />
          <rect x="396" y="114" width="20" height="146" />
          {/* Marina Bay Sands Iconic 3 Towers + SkyPark at Center-Back */}
          <path d="M276 250 L282 128 H296 L300 250 Z" fill="#1F5E5B" fillOpacity="0.32" />
          <path d="M310 250 L313 128 H327 L330 250 Z" fill="#1F5E5B" fillOpacity="0.32" />
          <path d="M340 250 L344 128 H358 L364 250 Z" fill="#1F5E5B" fillOpacity="0.32" />
          <path
            d="M266 125 Q320 118 378 124 L374 132 Q320 127 268 132 Z"
            fill="#1F5E5B"
            fillOpacity="0.48"
            stroke="#231F1A"
            strokeWidth="1.2"
          />
        </g>

        {/* Symmetrical HDB Heartland Blocks (Mid-ground Left & Right) */}
        {/* Left HDB Block */}
        <g transform="translate(52, 134)">
          <rect x="0" y="0" width="76" height="142" fill="#E8D7B9" stroke="#231F1A" strokeWidth="1.6" />
          <rect x="0" y="0" width="76" height="12" fill="#C87D32" stroke="#231F1A" strokeWidth="1.5" />
          {/* Grid Windows */}
          {[22, 44, 66, 88].map((y) => (
            <g key={`lhdb-${y}`} fill="#1F5E5B" stroke="#231F1A" strokeWidth="1">
              <rect x="10" y={y} width="12" height="14" rx="1" />
              <rect x="32" y={y} width="12" height="14" rx="1" />
              <rect x="54" y={y} width="12" height="14" rx="1" />
            </g>
          ))}
          {/* Void Deck Arches */}
          <path d="M12 142 V120 C12 113 24 113 24 120 V142 Z" fill="#231F1A" fillOpacity="0.82" />
          <path d="M32 142 V120 C32 113 44 113 44 120 V142 Z" fill="#231F1A" fillOpacity="0.82" />
          <path d="M52 142 V120 C52 113 64 113 64 120 V142 Z" fill="#231F1A" fillOpacity="0.82" />
        </g>

        {/* Right HDB Block (Mirrored) */}
        <g transform="translate(512, 134)">
          <rect x="0" y="0" width="76" height="142" fill="#E8D7B9" stroke="#231F1A" strokeWidth="1.6" />
          <rect x="0" y="0" width="76" height="12" fill="#C87D32" stroke="#231F1A" strokeWidth="1.5" />
          {[22, 44, 66, 88].map((y) => (
            <g key={`rhdb-${y}`} fill="#1F5E5B" stroke="#231F1A" strokeWidth="1">
              <rect x="10" y={y} width="12" height="14" rx="1" />
              <rect x="32" y={y} width="12" height="14" rx="1" />
              <rect x="54" y={y} width="12" height="14" rx="1" />
            </g>
          ))}
          <path d="M12 142 V120 C12 113 24 113 24 120 V142 Z" fill="#231F1A" fillOpacity="0.82" />
          <path d="M32 142 V120 C32 113 44 113 44 120 V142 Z" fill="#231F1A" fillOpacity="0.82" />
          <path d="M52 142 V120 C52 113 64 113 64 120 V142 Z" fill="#231F1A" fillOpacity="0.82" />
        </g>

        {/* Symmetrical Peranakan Shophouses (Foreground Left & Right) */}
        {/* Left Shophouse Pair */}
        <g transform="translate(122, 178)">
          {/* House 1 */}
          <polygon points="0,18 26,0 52,18" fill="#B84A39" stroke="#231F1A" strokeWidth="1.5" />
          <rect x="2" y="18" width="48" height="86" fill="#FCF9F2" stroke="#231F1A" strokeWidth="1.5" />
          <rect x="2" y="18" width="48" height="10" fill="#1F5E5B" stroke="#231F1A" strokeWidth="1.2" />
          {/* Louvered Shutters */}
          <rect x="9" y="34" width="13" height="22" rx="1" fill="#C87D32" stroke="#231F1A" strokeWidth="1.2" />
          <rect x="30" y="34" width="13" height="22" rx="1" fill="#C87D32" stroke="#231F1A" strokeWidth="1.2" />
          {/* Five-Foot-Way Arch */}
          <path d="M13 104 V74 C13 66 39 66 39 74 V104 Z" fill="#1F5E5B" stroke="#231F1A" strokeWidth="1.3" />
          <path d="M21 104 V80 C21 75 31 75 31 80 V104 Z" fill="#D9A441" fillOpacity="0.45" />

          {/* House 2 */}
          <g transform="translate(50, 8)">
            <polygon points="0,14 23,0 46,14" fill="#C87D32" stroke="#231F1A" strokeWidth="1.5" />
            <rect x="2" y="14" width="42" height="82" fill="#F2E4C9" stroke="#231F1A" strokeWidth="1.5" />
            <rect x="8" y="28" width="11" height="19" fill="#1F5E5B" stroke="#231F1A" strokeWidth="1.2" />
            <rect x="27" y="28" width="11" height="19" fill="#1F5E5B" stroke="#231F1A" strokeWidth="1.2" />
            <path d="M12 96 V68 C12 61 34 61 34 68 V96 Z" fill="#B84A39" stroke="#231F1A" strokeWidth="1.3" />
          </g>
        </g>

        {/* Right Shophouse Pair (Mirrored) */}
        <g transform="translate(422, 178)">
          {/* House 2 Inner */}
          <g transform="translate(0, 8)">
            <polygon points="0,14 23,0 46,14" fill="#C87D32" stroke="#231F1A" strokeWidth="1.5" />
            <rect x="2" y="14" width="42" height="82" fill="#F2E4C9" stroke="#231F1A" strokeWidth="1.5" />
            <rect x="8" y="28" width="11" height="19" fill="#1F5E5B" stroke="#231F1A" strokeWidth="1.2" />
            <rect x="27" y="28" width="11" height="19" fill="#1F5E5B" stroke="#231F1A" strokeWidth="1.2" />
            <path d="M12 96 V68 C12 61 34 61 34 68 V96 Z" fill="#B84A39" stroke="#231F1A" strokeWidth="1.3" />
          </g>
          {/* House 1 Outer */}
          <g transform="translate(44, 0)">
            <polygon points="0,18 26,0 52,18" fill="#B84A39" stroke="#231F1A" strokeWidth="1.5" />
            <rect x="2" y="18" width="48" height="86" fill="#FCF9F2" stroke="#231F1A" strokeWidth="1.5" />
            <rect x="2" y="18" width="48" height="10" fill="#1F5E5B" stroke="#231F1A" strokeWidth="1.2" />
            <rect x="9" y="34" width="13" height="22" rx="1" fill="#C87D32" stroke="#231F1A" strokeWidth="1.2" />
            <rect x="30" y="34" width="13" height="22" rx="1" fill="#C87D32" stroke="#231F1A" strokeWidth="1.2" />
            <path d="M13 104 V74 C13 66 39 66 39 74 V104 Z" fill="#1F5E5B" stroke="#231F1A" strokeWidth="1.3" />
            <path d="M21 104 V80 C21 75 31 75 31 80 V104 Z" fill="#D9A441" fillOpacity="0.45" />
          </g>
        </g>

        {/* Central Heritage Rain Tree + Green Mound */}
        <g>
          {/* Trunk & Spreading Branches */}
          <path
            d="M312 280 C313 255 312 232 296 212 M328 280 C327 255 328 232 344 212 M320 280 V214"
            stroke="#231F1A"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M314 280 C315 256 314 234 298 214 M326 280 C325 256 326 234 342 214 M320 280 V214"
            stroke="#7A4F2B"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
          {/* Umbrella Rain Tree Canopy */}
          <path
            d="M224 222 C222 192 252 178 278 184 C288 164 352 164 362 184 C388 178 418 192 416 222 C400 232 240 232 224 222 Z"
            fill="#2D4F3E"
            stroke="#231F1A"
            strokeWidth="1.8"
          />
          <path
            d="M242 216 C244 196 268 188 288 194 C298 178 342 178 352 194 C372 188 396 196 398 216"
            fill="none"
            stroke="#D9A441"
            strokeWidth="1.2"
            strokeOpacity="0.6"
          />
          {/* Side Mini Rain Trees for Symmetry */}
          <ellipse cx="220" cy="252" rx="22" ry="15" fill="#2D4F3E" stroke="#231F1A" strokeWidth="1.4" />
          <ellipse cx="420" cy="252" rx="22" ry="15" fill="#2D4F3E" stroke="#231F1A" strokeWidth="1.4" />
        </g>

        {/* Elevated MRT Viaduct & Train Silhouette */}
        <g transform="translate(0, 274)">
          {/* Viaduct Piers */}
          {[76, 174, 272, 368, 466, 564].map((x) => (
            <g key={`pier-${x}`}>
              <rect x={x - 7} y="16" width="14" height="32" fill="#D5C8B0" stroke="#231F1A" strokeWidth="1.4" />
              <path d={`M${x - 12} 16 H${x + 12} L${x + 7} 23 H${x - 7} Z`} fill="#C87D32" stroke="#231F1A" strokeWidth="1.2" />
            </g>
          ))}
          {/* Viaduct Deck */}
          <rect x="28" y="8" width="584" height="10" fill="#FCF9F2" stroke="#231F1A" strokeWidth="1.6" />
          <line x1="28" y1="13" x2="612" y2="13" stroke="#1F5E5B" strokeWidth="1.4" />

          {/* Centered Symmetrical 3-Car MRT Train */}
          <g transform="translate(230, -8)">
            <rect x="0" y="0" width="180" height="16" rx="6" fill="#FCF9F2" stroke="#231F1A" strokeWidth="1.5" />
            <rect x="4" y="9" width="172" height="3.5" fill="#B84A39" />
            {/* Windows */}
            {[12, 28, 44, 66, 82, 98, 114, 136, 152, 164].map((wx) => (
              <rect key={`mrtw-${wx}`} x={wx} y="3" width="9" height="4.5" rx="1" fill="#1F5E5B" />
            ))}
          </g>
        </g>

        {/* Coastal Promenades & Stylized Singapore Strait Waves */}
        <g transform="translate(0, 316)">
          <rect x="28" y="0" width="584" height="84" fill="#1F5E5B" />
          <rect x="28" y="0" width="584" height="84" fill="url(#tealHatch)" />
          {/* Engraved Wave Ridges */}
          <path
            d="M28 18 Q64 8 100 18 T172 18 T244 18 T316 18 T388 18 T460 18 T532 18 T612 18"
            fill="none"
            stroke="#FCF9F2"
            strokeWidth="1.6"
          />
          <path
            d="M28 36 Q64 26 100 36 T172 36 T244 36 T316 36 T388 36 T460 36 T532 36 T612 36"
            fill="none"
            stroke="#D9A441"
            strokeWidth="1.4"
            strokeOpacity="0.85"
          />
          <path
            d="M28 54 Q64 44 100 54 T172 54 T244 54 T316 54 T388 54 T460 54 T532 54 T612 54"
            fill="none"
            stroke="#FCF9F2"
            strokeWidth="1.3"
            strokeOpacity="0.7"
          />
          {/* Bottom Specimen Plate Caption Strip */}
          <rect x="28" y="64" width="584" height="20" fill="#231F1A" />
          <text
            x="320"
            y="77.5"
            textAnchor="middle"
            fill="#F7F2E7"
            fontSize="9.5"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="2.4"
          >
            SINGAPORE · ONE ISLAND · FIVE WAYS TO LOVE IT BACK
          </text>
        </g>
      </g>

      {/* Subtle Paper Grain Overlay */}
      <rect x="28" y="28" width="584" height="372" rx="8" fill="url(#dioramaHatch)" pointerEvents="none" />
    </svg>
  );
};
