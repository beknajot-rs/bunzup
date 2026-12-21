import React from 'react';

export function HotDogLogoIcon({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="13" width="34" height="14" rx="7" fill="#FFC72C" stroke="#1D1D1D" strokeWidth="2.5" />
      <rect x="6" y="16" width="28" height="8" rx="4" fill="#E63946" stroke="#1D1D1D" strokeWidth="2" />
      <path
        d="M9 20C11 17.5 13 22.5 15 20C17 17.5 19 22.5 21 20C23 17.5 25 22.5 27 20C29 17.5 30.5 21.5 31.5 20"
        stroke="#FFF8E7"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MenuCardArtwork({ type }: { type: 'double-sausage' | 'cola' | 'lemonade' }) {
  if (type === 'double-sausage') {
    return (
      <div className="w-full h-full bg-[#FFC72C]/25 flex items-center justify-center p-4">
        <svg viewBox="0 0 240 180" className="w-full h-full max-w-[210px]" fill="none" aria-hidden="true">
          <ellipse cx="120" cy="142" rx="86" ry="14" fill="#1D1D1D" fillOpacity="0.12" />
          {/* Bottom bun */}
          <rect x="28" y="88" width="184" height="46" rx="23" fill="#F4A236" stroke="#1D1D1D" strokeWidth="4" />
          {/* Two grilled sausages */}
          <rect x="20" y="64" width="200" height="28" rx="14" fill="#C93B2B" stroke="#1D1D1D" strokeWidth="4" />
          <rect x="24" y="82" width="192" height="26" rx="13" fill="#B02E20" stroke="#1D1D1D" strokeWidth="4" />
          {/* Grill marks */}
          <path d="M55 69L63 82M85 69L93 82M145 69L153 82M175 69L183 82" stroke="#1D1D1D" strokeWidth="3" strokeLinecap="round" />
          {/* Melted cheese */}
          <path
            d="M46 72C54 62 72 64 82 74C94 84 106 62 120 72C134 82 148 64 162 72C176 80 188 66 196 74L188 92C174 88 164 100 150 92C136 84 126 98 112 90C98 82 86 98 72 90C58 82 50 92 42 86L46 72Z"
            fill="#FFC72C"
            stroke="#1D1D1D"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Mustard & Ketchup swirl */}
          <path
            d="M44 79C56 71 68 87 80 79C92 71 104 87 116 79C128 71 140 87 152 79C164 71 176 87 192 79"
            stroke="#E63946"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          {/* Crispy onion bits */}
          <circle cx="88" cy="64" r="3" fill="#FFF8E7" stroke="#1D1D1D" strokeWidth="1.5" />
          <circle cx="122" cy="60" r="3.5" fill="#FFF8E7" stroke="#1D1D1D" strokeWidth="1.5" />
          <circle cx="156" cy="63" r="3" fill="#FFF8E7" stroke="#1D1D1D" strokeWidth="1.5" />
        </svg>
      </div>
    );
  }

  if (type === 'cola') {
    return (
      <div className="w-full h-full bg-[#E63946]/12 flex items-center justify-center p-4">
        <svg viewBox="0 0 240 180" className="w-full h-full max-w-[200px]" fill="none" aria-hidden="true">
          <ellipse cx="120" cy="154" rx="54" ry="10" fill="#1D1D1D" fillOpacity="0.12" />
          {/* Straw */}
          <path d="M138 22L126 56" stroke="#FFC72C" strokeWidth="7" strokeLinecap="round" />
          <path d="M138 22L126 56" stroke="#1D1D1D" strokeWidth="3" strokeLinecap="round" />
          {/* Cup body */}
          <path
            d="M80 56H160L148 148C147.2 151.5 144.2 154 140.6 154H99.4C95.8 154 92.8 151.5 92 148L80 56Z"
            fill="#E63946"
            stroke="#1D1D1D"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {/* White stripe band */}
          <path d="M84 88H156L153 116H87L84 88Z" fill="#FFF8E7" stroke="#1D1D1D" strokeWidth="3" />
          {/* Cup lid */}
          <rect x="74" y="46" width="92" height="14" rx="7" fill="#FFF8E7" stroke="#1D1D1D" strokeWidth="4" />
          {/* Fizz bubbles */}
          <circle cx="102" cy="72" r="3.5" fill="#FFF8E7" />
          <circle cx="136" cy="70" r="2.5" fill="#FFF8E7" />
          <circle cx="120" cy="132" r="4" fill="#FFC72C" stroke="#1D1D1D" strokeWidth="2" />
          <path d="M100 102H140" stroke="#E63946" strokeWidth="5" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#FFC72C]/20 flex items-center justify-center p-4">
      <svg viewBox="0 0 240 180" className="w-full h-full max-w-[200px]" fill="none" aria-hidden="true">
        <ellipse cx="120" cy="154" rx="52" ry="10" fill="#1D1D1D" fillOpacity="0.12" />
        {/* Straw */}
        <path d="M144 20L128 58" stroke="#E63946" strokeWidth="7" strokeLinecap="round" />
        <path d="M144 20L128 58" stroke="#1D1D1D" strokeWidth="2.5" strokeLinecap="round" />
        {/* Glass */}
        <path
          d="M82 54H158L146 148C145.4 151.4 142.5 154 139 154H101C97.5 154 94.6 151.4 94 148L82 54Z"
          fill="#FFF8E7"
          stroke="#1D1D1D"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {/* Lemonade fill */}
        <path
          d="M86 76H154L145 147C144.6 149.4 142.5 151 140 151H100C97.5 151 95.4 149.4 95 147L86 76Z"
          fill="#FFC72C"
        />
        {/* Ice cubes */}
        <rect x="98" y="88" width="20" height="20" rx="4" transform="rotate(-10 98 88)" fill="#FFF8E7" stroke="#1D1D1D" strokeWidth="2.5" />
        <rect x="122" y="102" width="18" height="18" rx="4" transform="rotate(14 122 102)" fill="#FFF8E7" stroke="#1D1D1D" strokeWidth="2.5" />
        {/* Lemon slice */}
        <circle cx="152" cy="54" r="18" fill="#FFC72C" stroke="#1D1D1D" strokeWidth="3.5" />
        <circle cx="152" cy="54" r="11" fill="#FFF8E7" stroke="#1D1D1D" strokeWidth="2" />
        {/* Mint leaf */}
        <path
          d="M94 56C94 42 110 38 116 48C110 58 98 60 94 56Z"
          fill="#2A9D8F"
          stroke="#1D1D1D"
          strokeWidth="2.5"
        />
      </svg>
    </div>
  );
}
