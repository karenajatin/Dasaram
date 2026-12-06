import React, { useId } from 'react';

interface OrnamentalGoldFrameProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  /** Compact mode scales down corner ornaments slightly for tighter drawers or thumbnails */
  size?: 'default' | 'compact';
}

/**
 * Reusable designer gold ornamental picture frame inspired by baroque double-rail
 * gold moldings, sculpted acanthus corner scrolls, and faceted diamond clasps.
 *
 * Uses modular fixed-aspect SVG ornaments at all 4 corners and 4 edge midpoints
 * paired with stretch-safe double metallic rails, so it adapts cleanly to portrait,
 * landscape, and square containers without distorting ornaments or covering the photo.
 */
export const OrnamentalGoldFrame: React.FC<OrnamentalGoldFrameProps> = ({
  children,
  className = '',
  innerClassName = '',
  size = 'default',
}) => {
  const uid = useId().replace(/:/g, '');
  const goldMainId = `ds-gold-main-${uid}`;
  const goldBrightId = `ds-gold-bright-${uid}`;
  const goldDeepId = `ds-gold-deep-${uid}`;
  const gemGradId = `ds-gem-${uid}`;

  const cornerDim =
    size === 'compact'
      ? 'w-10 h-10 sm:w-12 sm:h-12'
      : 'w-11 h-11 sm:w-14 sm:h-14 md:w-16 md:h-16';
  const claspDim =
    size === 'compact'
      ? 'w-5 h-5 sm:w-6 sm:h-6'
      : 'w-5 h-5 sm:w-7 sm:h-7 md:w-8 md:h-8';
  const outerRailInset =
    size === 'compact'
      ? 'inset-[5px] sm:inset-[6px]'
      : 'inset-[5.5px] sm:inset-[7px] md:inset-[8px]';
  const innerRailInset =
    size === 'compact'
      ? 'inset-[9px] sm:inset-[10.5px]'
      : 'inset-[10px] sm:inset-[12.5px] md:inset-[14.5px]';
  const matPadding =
    size === 'compact'
      ? 'p-[16px] sm:p-[22px]'
      : 'p-[18px] sm:p-[26px] md:p-[30px]';

  const CornerOrnament = ({
    positionClass,
    transform,
  }: {
    positionClass: string;
    transform?: string;
  }) => (
    <svg
      viewBox="0 0 80 80"
      aria-hidden="true"
      className={`pointer-events-none absolute z-20 ${cornerDim} ${positionClass} transition-transform duration-500`}
      style={transform ? { transform } : undefined}
      fill="none"
    >
      {/* Outer dark shadow backing so corner ornament sits cleanly over rail intersection */}
      <path
        d="M2 2 L32 2 C24 12 20 18 14 26 L2 32 Z"
        fill="#070708"
        fillOpacity="0.92"
      />

      {/* Outer Corner Diamond-Star Jewel Bezel (nested cleanly at outer apex) */}
      <g>
        <path
          d="M11 1.5 L20.5 11 L11 20.5 L1.5 11 Z"
          fill="#0a0908"
          stroke={`url(#${goldBrightId})`}
          strokeWidth="1.5"
        />
        <path
          d="M11 4.2 L17.8 11 L11 17.8 L4.2 11 Z"
          fill={`url(#${gemGradId})`}
          stroke={`url(#${goldDeepId})`}
          strokeWidth="0.7"
        />
        {/* Faceted diamond star cut lines */}
        <path
          d="M11 4.5 L12.4 9.6 L17.5 11 L12.4 12.4 L11 17.5 L9.6 12.4 L4.5 11 L9.6 9.6 Z"
          fill="#fffef9"
          fillOpacity="0.92"
        />
        <circle cx="11" cy="11" r="1.2" fill="#ffffff" />
      </g>

      {/* Sculpted Baroque Corner Elbow Joining Outer & Inner Gold Rails */}
      <path
        d="M18 11.5 C22 11.5 27 11.5 79 11.5"
        stroke={`url(#${goldMainId})`}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M11.5 18 C11.5 22 11.5 27 11.5 79"
        stroke={`url(#${goldMainId})`}
        strokeWidth="2.1"
        strokeLinecap="round"
      />

      {/* Curved Inner Gold Fillet Sweep */}
      <path
        d="M79 18.5 L47 18.5 C36 18.5 29 22 25 25 C22 29 18.5 36 18.5 47 L18.5 79"
        stroke={`url(#${goldMainId})`}
        strokeWidth="1.45"
        strokeLinecap="round"
      />

      {/* Baroque Acanthus & Fleur-de-Lis Corner Crest */}
      {/* Central diagonal sculpted lotus/acanthus spearhead */}
      <path
        d="M18.5 18.5 C26 19.5 33.5 24 38.5 38.5 C24 33.5 19.5 26 18.5 18.5 Z"
        fill={`url(#${goldMainId})`}
        stroke="#5f4218"
        strokeWidth="0.8"
      />
      {/* Bright upper facet & central spine on acanthus leaf */}
      <path
        d="M19.8 19.8 C26 21 31.5 25 36.2 36.2 C29.5 29 25 24.5 19.8 19.8 Z"
        fill={`url(#${goldBrightId})`}
        fillOpacity="0.85"
      />
      <path
        d="M21 21 L36.5 36.5"
        stroke="#fff6d6"
        strokeWidth="0.9"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />

      {/* Top-edge S-scroll volute curling into horizontal rail */}
      <path
        d="M26 17 C33 13 44 13.5 52 17.5 C57 20 62 19 65.5 15.5 C61 23 51 24.5 43.5 21 C38 18.5 32 19.5 28 23.5 Z"
        fill={`url(#${goldMainId})`}
        stroke="#5a3f17"
        strokeWidth="0.7"
      />
      <path
        d="M32 16.5 C39 14.5 47 15.5 53 18.5"
        stroke="#fff5d4"
        strokeWidth="0.85"
        strokeLinecap="round"
        strokeOpacity="0.75"
      />
      {/* Secondary delicate curl under top scroll */}
      <path
        d="M36 22.5 C40 24.5 44.5 28 41.5 31.5 C39.5 33.8 36 32.2 37 29.5 C37.8 27.6 39.8 28.4 39.4 29.8"
        stroke={`url(#${goldBrightId})`}
        strokeWidth="1.35"
        strokeLinecap="round"
      />

      {/* Left-edge S-scroll volute curling into vertical rail (mirrored symmetry) */}
      <path
        d="M17 26 C13 33 13.5 44 17.5 52 C20 57 19 62 15.5 65.5 C23 61 24.5 51 21 43.5 C18.5 38 19.5 32 23.5 28 Z"
        fill={`url(#${goldMainId})`}
        stroke="#5a3f17"
        strokeWidth="0.7"
      />
      <path
        d="M16.5 32 C14.5 39 15.5 47 18.5 53"
        stroke="#fff5d4"
        strokeWidth="0.85"
        strokeLinecap="round"
        strokeOpacity="0.75"
      />
      {/* Secondary delicate curl beside vertical scroll */}
      <path
        d="M22.5 36 C24.5 40 28 44.5 31.5 41.5 C33.8 39.5 32.2 36 29.5 37 C27.6 37.8 28.4 39.8 29.8 39.4"
        stroke={`url(#${goldBrightId})`}
        strokeWidth="1.35"
        strokeLinecap="round"
      />

      {/* Outer gold accent flourishes hugging the elbow */}
      <path
        d="M22 15.5 C26 12.2 32 11.2 38 12.8"
        stroke={`url(#${goldBrightId})`}
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M15.5 22 C12.2 26 11.2 32 12.8 38"
        stroke={`url(#${goldBrightId})`}
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );

  const MidpointClasp = ({ positionClass }: { positionClass: string }) => (
    <svg
      viewBox="0 0 36 36"
      aria-hidden="true"
      className={`pointer-events-none absolute z-20 ${claspDim} ${positionClass}`}
      fill="none"
    >
      {/* Outer beveled 4-point gold lozenge setting */}
      <path
        d="M18 1.5 L34.5 18 L18 34.5 L1.5 18 Z"
        fill="#090807"
        stroke={`url(#${goldMainId})`}
        strokeWidth="1.65"
      />
      {/* Secondary inner gold collar */}
      <path
        d="M18 5.2 L30.8 18 L18 30.8 L5.2 18 Z"
        fill={`url(#${goldDeepId})`}
        stroke={`url(#${goldBrightId})`}
        strokeWidth="1.05"
      />
      {/* Faceted champagne-diamond centerpiece */}
      <path
        d="M18 8.2 L27.8 18 L18 27.8 L8.2 18 Z"
        fill={`url(#${gemGradId})`}
        stroke="#6a4d1f"
        strokeWidth="0.65"
      />
      {/* Brilliant 4-point star glint */}
      <path
        d="M18 8.8 L20.1 15.9 L27.2 18 L20.1 20.1 L18 27.2 L15.9 20.1 L8.8 18 L15.9 15.9 Z"
        fill="#fffef9"
        fillOpacity="0.95"
      />
      <circle cx="18" cy="18" r="1.4" fill="#ffffff" />
    </svg>
  );

  return (
    <div
      className={`ornamental-gold-frame relative w-full h-full flex items-center justify-center bg-[#070708] select-none ${className}`}
    >
      {/* Hidden shared SVG gradient definitions (scoped uniquely per instance via useId) */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <linearGradient id={goldMainId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f5de9e" />
            <stop offset="28%" stopColor="#d4ab62" />
            <stop offset="56%" stopColor="#fcebb8" />
            <stop offset="82%" stopColor="#a97e3b" />
            <stop offset="100%" stopColor="#e2be78" />
          </linearGradient>
          <linearGradient id={goldBrightId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fff7dc" />
            <stop offset="45%" stopColor="#e7c47d" />
            <stop offset="100%" stopColor="#b98e47" />
          </linearGradient>
          <linearGradient id={goldDeepId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9c7536" />
            <stop offset="50%" stopColor="#5d4017" />
            <stop offset="100%" stopColor="#c49a52" />
          </linearGradient>
          <radialGradient id={gemGradId} cx="42%" cy="38%" r="65%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="42%" stopColor="#f8edd4" />
            <stop offset="78%" stopColor="#d4b47a" />
            <stop offset="100%" stopColor="#8f6b32" />
          </radialGradient>
        </defs>
      </svg>

      {/* Layered Double Metallic Gold Molding Rails (Stretch-safe across any aspect ratio) */}
      <div
        aria-hidden="true"
        className={`ornamental-rail-outer pointer-events-none absolute ${outerRailInset} z-10`}
      />
      <div
        aria-hidden="true"
        className={`ornamental-rail-inner pointer-events-none absolute ${innerRailInset} z-10`}
      />

      {/* Restrained Metallic Specular Sheen Flares along all 4 rails (matching reference glints) */}
      <span
        aria-hidden="true"
        className={`ornamental-glint-h pointer-events-none absolute ${size === 'compact' ? 'top-[5.5px]' : 'top-[6.5px] sm:top-[7.5px]'} left-[24%] z-10`}
      />
      <span
        aria-hidden="true"
        className={`ornamental-glint-h pointer-events-none absolute ${size === 'compact' ? 'top-[5.5px]' : 'top-[6.5px] sm:top-[7.5px]'} right-[24%] z-10`}
      />
      <span
        aria-hidden="true"
        className={`ornamental-glint-h pointer-events-none absolute ${size === 'compact' ? 'bottom-[5.5px]' : 'bottom-[6.5px] sm:bottom-[7.5px]'} left-[24%] z-10`}
      />
      <span
        aria-hidden="true"
        className={`ornamental-glint-h pointer-events-none absolute ${size === 'compact' ? 'bottom-[5.5px]' : 'bottom-[6.5px] sm:bottom-[7.5px]'} right-[24%] z-10`}
      />
      <span
        aria-hidden="true"
        className={`ornamental-glint-v pointer-events-none absolute ${size === 'compact' ? 'left-[5.5px]' : 'left-[6.5px] sm:left-[7.5px]'} top-[26%] z-10`}
      />
      <span
        aria-hidden="true"
        className={`ornamental-glint-v pointer-events-none absolute ${size === 'compact' ? 'left-[5.5px]' : 'left-[6.5px] sm:left-[7.5px]'} bottom-[26%] z-10`}
      />
      <span
        aria-hidden="true"
        className={`ornamental-glint-v pointer-events-none absolute ${size === 'compact' ? 'right-[5.5px]' : 'right-[6.5px] sm:right-[7.5px]'} top-[26%] z-10`}
      />
      <span
        aria-hidden="true"
        className={`ornamental-glint-v pointer-events-none absolute ${size === 'compact' ? 'right-[5.5px]' : 'right-[6.5px] sm:right-[7.5px]'} bottom-[26%] z-10`}
      />

      {/* Four Sculpted Baroque Acanthus + Diamond-Jewel Corner Ornaments */}
      <CornerOrnament positionClass="top-0 left-0" />
      <CornerOrnament positionClass="top-0 right-0" transform="scaleX(-1)" />
      <CornerOrnament positionClass="bottom-0 left-0" transform="scaleY(-1)" />
      <CornerOrnament positionClass="bottom-0 right-0" transform="scale(-1, -1)" />

      {/* Four Midpoint Diamond Clasp Medallions (Top, Bottom, Left, Right) */}
      <MidpointClasp
        positionClass={`${size === 'compact' ? 'top-[9px]' : 'top-[10.5px] sm:top-[12px]'} left-1/2 -translate-x-1/2 -translate-y-1/2`}
      />
      <MidpointClasp
        positionClass={`${size === 'compact' ? 'bottom-[9px]' : 'bottom-[10.5px] sm:bottom-[12px]'} left-1/2 -translate-x-1/2 translate-y-1/2`}
      />
      <MidpointClasp
        positionClass={`${size === 'compact' ? 'left-[9px]' : 'left-[10.5px] sm:left-[12px]'} top-1/2 -translate-y-1/2 -translate-x-1/2`}
      />
      <MidpointClasp
        positionClass={`${size === 'compact' ? 'right-[9px]' : 'right-[10.5px] sm:right-[12px]'} top-1/2 -translate-y-1/2 translate-x-1/2`}
      />

      {/* Deep Obsidian Velvet Interior Mat & Unobstructed Photo Stage */}
      <div
        className={`relative z-0 w-full h-full flex items-center justify-center overflow-hidden ${matPadding} ${innerClassName}`}
      >
        <div className="relative w-full h-full flex items-center justify-center bg-[#09090b] shadow-[inset_0_0_24px_rgba(0,0,0,0.85)] overflow-hidden">
          {children}
        </div>
      </div>
    </div>
  );
};
