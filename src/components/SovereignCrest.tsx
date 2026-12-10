interface SovereignCrestProps {
  className?: string;
}

export function SovereignCrest({ className = 'h-12 w-12' }: SovereignCrestProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="crest-gold" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5DFA6" />
          <stop offset="50%" stopColor="#D9B05F" />
          <stop offset="100%" stopColor="#9E7936" />
        </linearGradient>
        <linearGradient id="crest-silver" x1="56" y1="8" x2="8" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#C8D1DF" />
          <stop offset="100%" stopColor="#7C8596" />
        </linearGradient>
        <linearGradient id="crest-sapphire" x1="18" y1="22" x2="31" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="50%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <linearGradient id="crest-crimson" x1="33" y1="22" x2="46" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="50%" stopColor="#E11D48" />
          <stop offset="100%" stopColor="#881337" />
        </linearGradient>
      </defs>

      {/* Outer Brushed Gold Octagonal Frame */}
      <polygon
        points="32,3 53,11 61,32 53,53 32,61 11,53 3,32 11,11"
        stroke="url(#crest-gold)"
        strokeWidth="1.25"
        fill="rgba(4,4,6,0.72)"
      />

      {/* Inner Polished Silver Diamond */}
      <polygon
        points="32,10 54,32 32,54 10,32"
        stroke="url(#crest-silver)"
        strokeWidth="1.15"
        fill="none"
      />

      {/* Left Imperial Sapphire Facet */}
      <polygon points="30.5,20 20.5,32 30.5,44" fill="url(#crest-sapphire)" opacity="0.92" />

      {/* Right Royal Crimson Facet */}
      <polygon points="33.5,20 43.5,32 33.5,44" fill="url(#crest-crimson)" opacity="0.92" />

      {/* Center Vertical Gold Axis */}
      <line x1="32" y1="14" x2="32" y2="50" stroke="url(#crest-gold)" strokeWidth="1.2" />
    </svg>
  );
}
