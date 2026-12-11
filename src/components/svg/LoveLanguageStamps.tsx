import React from 'react';
import { LoveLanguageId } from '../../data/quizData';

interface StampProps {
  language: LoveLanguageId;
  className?: string;
}

/**
 * Generates a self-contained SVG string for each Love Language vintage postal emblem.
 * Used both for inline React rendering and crisp HTML5 Canvas rasterization for PNG download.
 */
export function getArchetypeStampSvgMarkup(language: LoveLanguageId): string {
  switch (language) {
    case LoveLanguageId.ActsOfService:
      // Shaded linkway arch + MRT train + rain tree canopy inside an octagonal heritage teal seal
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" width="180" height="180">
        <rect x="8" y="8" width="164" height="164" rx="18" fill="#FCF9F2" stroke="#231F1A" stroke-width="2.5"/>
        <rect x="15" y="15" width="150" height="150" rx="13" fill="#E5EFEF" stroke="#1F5E5B" stroke-width="1.5" stroke-dasharray="3 3"/>
        <circle cx="90" cy="78" r="46" fill="#D9A441" fill-opacity="0.28" stroke="#1F5E5B" stroke-width="1.6"/>
        <path d="M40 128 V84 C40 60 140 60 140 84 V128" fill="#FCF9F2" stroke="#231F1A" stroke-width="2.2"/>
        <path d="M52 128 V88 C52 70 128 70 128 88 V128" fill="#1F5E5B" fill-opacity="0.14" stroke="#1F5E5B" stroke-width="1.5"/>
        <path d="M58 64 C58 42 122 42 122 64 Z" fill="#2D4F3E" stroke="#231F1A" stroke-width="1.8"/>
        <rect x="46" y="103" width="88" height="16" rx="5" fill="#FCF9F2" stroke="#231F1A" stroke-width="2"/>
        <rect x="50" y="112" width="80" height="3.5" fill="#B84A39"/>
        <rect x="56" y="106" width="10" height="4.5" rx="1" fill="#1F5E5B"/>
        <rect x="72" y="106" width="10" height="4.5" rx="1" fill="#1F5E5B"/>
        <rect x="98" y="106" width="10" height="4.5" rx="1" fill="#1F5E5B"/>
        <rect x="114" y="106" width="10" height="4.5" rx="1" fill="#1F5E5B"/>
        <line x1="30" y1="128" x2="150" y2="128" stroke="#231F1A" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M36 144 H144" stroke="#1F5E5B" stroke-width="1.5" stroke-dasharray="2 3"/>
      </svg>`;

    case LoveLanguageId.QualityTime:
      // Kopitiam ceramic cup & saucer beneath an HDB void-deck arch & warm lantern glow
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" width="180" height="180">
        <rect x="8" y="8" width="164" height="164" rx="18" fill="#FCF9F2" stroke="#231F1A" stroke-width="2.5"/>
        <rect x="15" y="15" width="150" height="150" rx="13" fill="#F7EBDC" stroke="#C87D32" stroke-width="1.5" stroke-dasharray="3 3"/>
        <path d="M40 138 V78 C40 44 140 44 140 78 V138 Z" fill="#FCF9F2" stroke="#231F1A" stroke-width="2.2"/>
        <circle cx="90" cy="60" r="10" fill="#D9A441" stroke="#231F1A" stroke-width="1.6"/>
        <line x1="90" y1="42" x2="90" y2="50" stroke="#231F1A" stroke-width="1.8"/>
        <path d="M78 86 Q74 78 80 71" fill="none" stroke="#C87D32" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M90 84 Q86 75 92 68" fill="none" stroke="#C87D32" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M102 86 Q98 78 104 71" fill="none" stroke="#C87D32" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M62 94 H114 V111 C114 123 102 128 88 128 C74 128 62 123 62 111 Z" fill="#FCF9F2" stroke="#231F1A" stroke-width="2.2"/>
        <path d="M114 98 H122 C127 98 127 112 122 112 H114" fill="none" stroke="#231F1A" stroke-width="2.2"/>
        <path d="M64 106 H112" stroke="#2D4F3E" stroke-width="2.2"/>
        <path d="M52 129 H128 C126 136 116 138 90 138 C64 138 54 136 52 129 Z" fill="#C87D32" stroke="#231F1A" stroke-width="2"/>
        <line x1="30" y1="138" x2="150" y2="138" stroke="#231F1A" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`;

    case LoveLanguageId.WordsOfAffirmation:
      // Ornate Peranakan shophouse gable with louvered windows & heritage story scroll
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" width="180" height="180">
        <rect x="8" y="8" width="164" height="164" rx="18" fill="#FCF9F2" stroke="#231F1A" stroke-width="2.5"/>
        <rect x="15" y="15" width="150" height="150" rx="13" fill="#F5E5E2" stroke="#B84A39" stroke-width="1.5" stroke-dasharray="3 3"/>
        <polygon points="40,66 90,34 140,66" fill="#B84A39" stroke="#231F1A" stroke-width="2.2"/>
        <rect x="44" y="66" width="92" height="72" fill="#FCF9F2" stroke="#231F1A" stroke-width="2.2"/>
        <rect x="44" y="66" width="92" height="11" fill="#1F5E5B" stroke="#231F1A" stroke-width="1.6"/>
        <rect x="56" y="85" width="16" height="24" fill="#C87D32" stroke="#231F1A" stroke-width="1.6"/>
        <rect x="108" y="85" width="16" height="24" fill="#C87D32" stroke="#231F1A" stroke-width="1.6"/>
        <path d="M77 138 V96 C77 86 103 86 103 96 V138 Z" fill="#B84A39" fill-opacity="0.2" stroke="#231F1A" stroke-width="2"/>
        <circle cx="90" cy="54" r="6" fill="#D9A441" stroke="#231F1A" stroke-width="1.5"/>
        <line x1="84" y1="108" x2="96" y2="108" stroke="#231F1A" stroke-width="1.6" stroke-linecap="round"/>
        <line x1="84" y1="115" x2="96" y2="115" stroke="#231F1A" stroke-width="1.6" stroke-linecap="round"/>
        <line x1="84" y1="122" x2="92" y2="122" stroke="#231F1A" stroke-width="1.6" stroke-linecap="round"/>
        <line x1="30" y1="138" x2="150" y2="138" stroke="#231F1A" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`;

    case LoveLanguageId.GiftGiving:
      // Marina skyline & green-roof Barrage arc with radiating drafting compass sun
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" width="180" height="180">
        <rect x="8" y="8" width="164" height="164" rx="18" fill="#FCF9F2" stroke="#231F1A" stroke-width="2.5"/>
        <rect x="15" y="15" width="150" height="150" rx="13" fill="#F6EEDB" stroke="#B3821E" stroke-width="1.5" stroke-dasharray="3 3"/>
        <circle cx="90" cy="84" r="46" fill="#D9A441" fill-opacity="0.35" stroke="#B3821E" stroke-width="1.5"/>
        <line x1="90" y1="28" x2="90" y2="44" stroke="#231F1A" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="48" y1="46" x2="59" y2="57" stroke="#231F1A" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="132" y1="46" x2="121" y2="57" stroke="#231F1A" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M56 118 L60 66 H72 L75 118 Z" fill="#1F5E5B" stroke="#231F1A" stroke-width="1.8"/>
        <path d="M82 118 L85 66 H95 L98 118 Z" fill="#1F5E5B" stroke="#231F1A" stroke-width="1.8"/>
        <path d="M105 118 L108 66 H120 L124 118 Z" fill="#1F5E5B" stroke="#231F1A" stroke-width="1.8"/>
        <path d="M46 62 Q90 54 134 62 L131 69 Q90 62 49 69 Z" fill="#D9A441" stroke="#231F1A" stroke-width="1.8"/>
        <path d="M36 126 Q90 100 144 126 Z" fill="#2D4F3E" stroke="#231F1A" stroke-width="2"/>
        <path d="M36 137 Q63 130 90 137 T144 137" fill="none" stroke="#1F5E5B" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`;

    case LoveLanguageId.PhysicalTouch:
      // Spreading Heritage Rain Tree canopy over boardwalk & coastal waves
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" width="180" height="180">
        <rect x="8" y="8" width="164" height="164" rx="18" fill="#FCF9F2" stroke="#231F1A" stroke-width="2.5"/>
        <rect x="15" y="15" width="150" height="150" rx="13" fill="#E5EDE8" stroke="#2D4F3E" stroke-width="1.5" stroke-dasharray="3 3"/>
        <circle cx="90" cy="76" r="44" fill="#D9A441" fill-opacity="0.25" stroke="#2D4F3E" stroke-width="1.4"/>
        <path d="M84 122 C85 104 84 94 72 82 M96 122 C95 104 96 94 108 82 M90 122 V82" stroke="#231F1A" stroke-width="4.5" stroke-linecap="round" fill="none"/>
        <path d="M38 86 C36 64 58 54 74 58 C82 42 98 42 106 58 C122 54 144 64 142 86 C126 93 54 93 38 86 Z" fill="#2D4F3E" stroke="#231F1A" stroke-width="2"/>
        <path d="M52 78 C68 68 112 68 128 78" fill="none" stroke="#D9A441" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M58 124 L74 108 H106 L122 124 Z" fill="#C87D32" stroke="#231F1A" stroke-width="1.8"/>
        <line x1="65" y1="118" x2="115" y2="118" stroke="#231F1A" stroke-width="1.3"/>
        <path d="M34 134 Q62 126 90 134 T146 134" fill="none" stroke="#1F5E5B" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M40 144 Q65 137 90 144 T140 144" fill="none" stroke="#2D4F3E" stroke-width="1.8" stroke-linecap="round"/>
      </svg>`;
  }
}

export const LoveLanguageStampSvg: React.FC<StampProps> = ({ language, className = 'w-28 h-28' }) => {
  const markup = getArchetypeStampSvgMarkup(language);
  // Render crisp inline SVG directly in React without dangerouslySetInnerHTML by matching each variant
  // Wait: React SVG elements are even cleaner and avoid raw HTML injection! Let's render declarative JSX matching the exact markup.
  void markup;

  return (
    <svg
      viewBox="0 0 180 180"
      className={className}
      role="img"
      aria-label={`${language} vintage stamp emblem`}
      xmlns="http://www.w3.org/2000/svg"
    >
      {language === LoveLanguageId.ActsOfService && (
        <>
          <rect x="8" y="8" width="164" height="164" rx="18" fill="#FCF9F2" stroke="#231F1A" strokeWidth="2.5" />
          <rect
            x="15"
            y="15"
            width="150"
            height="150"
            rx="13"
            fill="#E5EFEF"
            stroke="#1F5E5B"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <circle cx="90" cy="78" r="46" fill="#D9A441" fillOpacity="0.28" stroke="#1F5E5B" strokeWidth="1.6" />
          <path d="M40 128 V84 C40 60 140 60 140 84 V128" fill="#FCF9F2" stroke="#231F1A" strokeWidth="2.2" />
          <path d="M52 128 V88 C52 70 128 70 128 88 V128" fill="#1F5E5B" fillOpacity="0.14" stroke="#1F5E5B" strokeWidth="1.5" />
          <path d="M58 64 C58 42 122 42 122 64 Z" fill="#2D4F3E" stroke="#231F1A" strokeWidth="1.8" />
          <rect x="46" y="103" width="88" height="16" rx="5" fill="#FCF9F2" stroke="#231F1A" strokeWidth="2" />
          <rect x="50" y="112" width="80" height="3.5" fill="#B84A39" />
          <rect x="56" y="106" width="10" height="4.5" rx="1" fill="#1F5E5B" />
          <rect x="72" y="106" width="10" height="4.5" rx="1" fill="#1F5E5B" />
          <rect x="98" y="106" width="10" height="4.5" rx="1" fill="#1F5E5B" />
          <rect x="114" y="106" width="10" height="4.5" rx="1" fill="#1F5E5B" />
          <line x1="30" y1="128" x2="150" y2="128" stroke="#231F1A" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M36 144 H144" stroke="#1F5E5B" strokeWidth="1.5" strokeDasharray="2 3" />
        </>
      )}

      {language === LoveLanguageId.QualityTime && (
        <>
          <rect x="8" y="8" width="164" height="164" rx="18" fill="#FCF9F2" stroke="#231F1A" strokeWidth="2.5" />
          <rect
            x="15"
            y="15"
            width="150"
            height="150"
            rx="13"
            fill="#F7EBDC"
            stroke="#C87D32"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <path d="M40 138 V78 C40 44 140 44 140 78 V138 Z" fill="#FCF9F2" stroke="#231F1A" strokeWidth="2.2" />
          <circle cx="90" cy="60" r="10" fill="#D9A441" stroke="#231F1A" strokeWidth="1.6" />
          <line x1="90" y1="42" x2="90" y2="50" stroke="#231F1A" strokeWidth="1.8" />
          <path d="M78 86 Q74 78 80 71" fill="none" stroke="#C87D32" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M90 84 Q86 75 92 68" fill="none" stroke="#C87D32" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M102 86 Q98 78 104 71" fill="none" stroke="#C87D32" strokeWidth="1.8" strokeLinecap="round" />
          <path
            d="M62 94 H114 V111 C114 123 102 128 88 128 C74 128 62 123 62 111 Z"
            fill="#FCF9F2"
            stroke="#231F1A"
            strokeWidth="2.2"
          />
          <path d="M114 98 H122 C127 98 127 112 122 112 H114" fill="none" stroke="#231F1A" strokeWidth="2.2" />
          <path d="M64 106 H112" stroke="#2D4F3E" strokeWidth="2.2" />
          <path d="M52 129 H128 C126 136 116 138 90 138 C64 138 54 136 52 129 Z" fill="#C87D32" stroke="#231F1A" strokeWidth="2" />
          <line x1="30" y1="138" x2="150" y2="138" stroke="#231F1A" strokeWidth="2.4" strokeLinecap="round" />
        </>
      )}

      {language === LoveLanguageId.WordsOfAffirmation && (
        <>
          <rect x="8" y="8" width="164" height="164" rx="18" fill="#FCF9F2" stroke="#231F1A" strokeWidth="2.5" />
          <rect
            x="15"
            y="15"
            width="150"
            height="150"
            rx="13"
            fill="#F5E5E2"
            stroke="#B84A39"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <polygon points="40,66 90,34 140,66" fill="#B84A39" stroke="#231F1A" strokeWidth="2.2" />
          <rect x="44" y="66" width="92" height="72" fill="#FCF9F2" stroke="#231F1A" strokeWidth="2.2" />
          <rect x="44" y="66" width="92" height="11" fill="#1F5E5B" stroke="#231F1A" strokeWidth="1.6" />
          <rect x="56" y="85" width="16" height="24" fill="#C87D32" stroke="#231F1A" strokeWidth="1.6" />
          <rect x="108" y="85" width="16" height="24" fill="#C87D32" stroke="#231F1A" strokeWidth="1.6" />
          <path d="M77 138 V96 C77 86 103 86 103 96 V138 Z" fill="#B84A39" fillOpacity="0.2" stroke="#231F1A" strokeWidth="2" />
          <circle cx="90" cy="54" r="6" fill="#D9A441" stroke="#231F1A" strokeWidth="1.5" />
          <line x1="84" y1="108" x2="96" y2="108" stroke="#231F1A" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="84" y1="115" x2="96" y2="115" stroke="#231F1A" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="84" y1="122" x2="92" y2="122" stroke="#231F1A" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="30" y1="138" x2="150" y2="138" stroke="#231F1A" strokeWidth="2.4" strokeLinecap="round" />
        </>
      )}

      {language === LoveLanguageId.GiftGiving && (
        <>
          <rect x="8" y="8" width="164" height="164" rx="18" fill="#FCF9F2" stroke="#231F1A" strokeWidth="2.5" />
          <rect
            x="15"
            y="15"
            width="150"
            height="150"
            rx="13"
            fill="#F6EEDB"
            stroke="#B3821E"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <circle cx="90" cy="84" r="46" fill="#D9A441" fillOpacity="0.35" stroke="#B3821E" strokeWidth="1.5" />
          <line x1="90" y1="28" x2="90" y2="44" stroke="#231F1A" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="48" y1="46" x2="59" y2="57" stroke="#231F1A" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="132" y1="46" x2="121" y2="57" stroke="#231F1A" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M56 118 L60 66 H72 L75 118 Z" fill="#1F5E5B" stroke="#231F1A" strokeWidth="1.8" />
          <path d="M82 118 L85 66 H95 L98 118 Z" fill="#1F5E5B" stroke="#231F1A" strokeWidth="1.8" />
          <path d="M105 118 L108 66 H120 L124 118 Z" fill="#1F5E5B" stroke="#231F1A" strokeWidth="1.8" />
          <path d="M46 62 Q90 54 134 62 L131 69 Q90 62 49 69 Z" fill="#D9A441" stroke="#231F1A" strokeWidth="1.8" />
          <path d="M36 126 Q90 100 144 126 Z" fill="#2D4F3E" stroke="#231F1A" strokeWidth="2" />
          <path d="M36 137 Q63 130 90 137 T144 137" fill="none" stroke="#1F5E5B" strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}

      {language === LoveLanguageId.PhysicalTouch && (
        <>
          <rect x="8" y="8" width="164" height="164" rx="18" fill="#FCF9F2" stroke="#231F1A" strokeWidth="2.5" />
          <rect
            x="15"
            y="15"
            width="150"
            height="150"
            rx="13"
            fill="#E5EDE8"
            stroke="#2D4F3E"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <circle cx="90" cy="76" r="44" fill="#D9A441" fillOpacity="0.25" stroke="#2D4F3E" strokeWidth="1.4" />
          <path
            d="M84 122 C85 104 84 94 72 82 M96 122 C95 104 96 94 108 82 M90 122 V82"
            stroke="#231F1A"
            strokeWidth="4.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M38 86 C36 64 58 54 74 58 C82 42 98 42 106 58 C122 54 144 64 142 86 C126 93 54 93 38 86 Z"
            fill="#2D4F3E"
            stroke="#231F1A"
            strokeWidth="2"
          />
          <path d="M52 78 C68 68 112 68 128 78" fill="none" stroke="#D9A441" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M58 124 L74 108 H106 L122 124 Z" fill="#C87D32" stroke="#231F1A" strokeWidth="1.8" />
          <line x1="65" y1="118" x2="115" y2="118" stroke="#231F1A" strokeWidth="1.3" />
          <path d="M34 134 Q62 126 90 134 T146 134" fill="none" stroke="#1F5E5B" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M40 144 Q65 137 90 144 T140 144" fill="none" stroke="#2D4F3E" strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
};
