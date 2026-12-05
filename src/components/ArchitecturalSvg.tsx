import React from 'react';
import { CollectionPiece } from '../data/dasaramData';

interface GarmentSvgProps {
  variant: CollectionPiece['svgVariant'];
  className?: string;
}

export const GarmentArchitecturalSvg: React.FC<GarmentSvgProps> = ({
  variant,
  className = 'w-full h-full',
}) => {
  switch (variant) {
    case 'overcoat':
      return (
        <svg viewBox="0 0 420 260" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ov-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#c6a87c" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#c6a87c" stopOpacity="0.18" />
            </linearGradient>
          </defs>
          {/* Drafting axis grid */}
          <line x1="210" y1="16" x2="210" y2="244" stroke="#c6a87c" strokeOpacity="0.18" strokeDasharray="3 5" />
          <line x1="60" y1="78" x2="360" y2="78" stroke="#c6a87c" strokeOpacity="0.12" />
          <line x1="80" y1="165" x2="340" y2="165" stroke="#c6a87c" strokeOpacity="0.12" />
          {/* Architectural Double-Faced Overcoat Pattern */}
          <path
            d="M178 36 L210 54 L242 36 L296 58 L322 142 L292 148 L272 86 L266 232 L154 232 L148 86 L128 148 L98 142 L124 58 Z"
            stroke="url(#ov-gold)"
            strokeWidth="1.2"
          />
          {/* Deep tailored lapels */}
          <path d="M178 36 L210 124 L242 36" stroke="#c6a87c" strokeWidth="1" />
          <path d="M170 40 L196 128 L210 124 L224 128 L250 40" stroke="#c6a87c" strokeOpacity="0.45" strokeWidth="0.8" />
          {/* Concealed horn closures */}
          <circle cx="210" cy="142" r="2.2" fill="#c6a87c" />
          <circle cx="210" cy="168" r="2.2" fill="#c6a87c" fillOpacity="0.7" />
          {/* Seam allowance crosshairs */}
          <path d="M154 232 L144 232 M266 232 L276 232" stroke="#c6a87c" strokeOpacity="0.4" />
        </svg>
      );

    case 'tuxedo':
      return (
        <svg viewBox="0 0 320 260" fill="none" className={className} aria-hidden="true">
          <line x1="160" y1="20" x2="160" y2="240" stroke="#c6a87c" strokeOpacity="0.16" strokeDasharray="2 5" />
          {/* Shawl Collar Jacket */}
          <path
            d="M132 42 L160 58 L188 42 L238 64 L256 156 L228 160 L214 96 L206 218 L160 206 L114 218 L106 96 L92 160 L64 156 L82 64 Z"
            stroke="#c6a87c"
            strokeOpacity="0.82"
            strokeWidth="1.15"
          />
          {/* Curved continuous shawl lapel */}
          <path
            d="M132 42 C136 96, 148 124, 160 144 C172 124, 184 96, 188 42"
            stroke="#dec499"
            strokeWidth="1.1"
          />
          {/* Waist suppression darts */}
          <path d="M134 114 L130 186 M186 114 L190 186" stroke="#c6a87c" strokeOpacity="0.35" strokeWidth="0.8" />
          <circle cx="160" cy="148" r="2.5" stroke="#c6a87c" strokeWidth="1" />
        </svg>
      );

    case 'cape':
      return (
        <svg viewBox="0 0 320 260" fill="none" className={className} aria-hidden="true">
          {/* Concentric arc draping study */}
          <path
            d="M138 42 L182 42 L262 214 C210 232, 110 232, 58 214 Z"
            stroke="#c6a87c"
            strokeOpacity="0.85"
            strokeWidth="1.15"
          />
          <path
            d="M148 48 L120 222 M172 48 L200 222 M160 46 L160 226"
            stroke="#c6a87c"
            strokeOpacity="0.28"
            strokeWidth="0.8"
          />
          {/* Brushed brass bar clasp */}
          <rect x="142" y="48" width="36" height="5" stroke="#dec499" strokeWidth="1.2" fill="#c6a87c" fillOpacity="0.25" />
          <path d="M84 154 C132 168, 188 168, 236 154" stroke="#c6a87c" strokeOpacity="0.2" strokeDasharray="3 4" />
        </svg>
      );

    case 'gown':
      return (
        <svg viewBox="0 0 420 260" fill="none" className={className} aria-hidden="true">
          {/* True 45-degree bias drafting diagonals */}
          <line x1="90" y1="24" x2="330" y2="236" stroke="#c6a87c" strokeOpacity="0.13" />
          <line x1="330" y1="24" x2="90" y2="236" stroke="#c6a87c" strokeOpacity="0.13" />
          {/* Column silhouette */}
          <path
            d="M174 34 L246 34 L234 94 C228 122, 236 174, 252 232 L168 232 C184 174, 192 122, 186 94 Z"
            stroke="#c6a87c"
            strokeOpacity="0.88"
            strokeWidth="1.2"
          />
          {/* Exposed geometric spine */}
          <path d="M196 34 L210 116 L224 34" stroke="#dec499" strokeWidth="1" />
          <line x1="210" y1="116" x2="210" y2="232" stroke="#c6a87c" strokeOpacity="0.45" strokeWidth="0.85" />
          <circle cx="210" cy="116" r="3" fill="#c6a87c" />
        </svg>
      );

    case 'trouser':
      return (
        <svg viewBox="0 0 320 240" fill="none" className={className} aria-hidden="true">
          {/* High-waist trouser geometry */}
          <path
            d="M112 30 L208 30 L220 214 L172 214 L160 112 L148 214 L100 214 Z"
            stroke="#c6a87c"
            strokeOpacity="0.85"
            strokeWidth="1.15"
          />
          {/* Extended waistband */}
          <line x1="111" y1="48" x2="209" y2="48" stroke="#dec499" strokeWidth="1" />
          {/* Deep double reverse pleats */}
          <path d="M134 48 L128 214 M144 48 L140 94 M186 48 L192 214 M176 48 L180 94" stroke="#c6a87c" strokeOpacity="0.4" strokeWidth="0.85" />
          {/* Weighted turn-up cuffs */}
          <line x1="101" y1="198" x2="149" y2="198" stroke="#c6a87c" strokeOpacity="0.55" />
          <line x1="171" y1="198" x2="219" y2="198" stroke="#c6a87c" strokeOpacity="0.55" />
        </svg>
      );

    case 'vessel':
      return (
        <svg viewBox="0 0 320 240" fill="none" className={className} aria-hidden="true">
          {/* Isometric Garment Trunk Architectural Drawing */}
          <polygon
            points="72,72 248,72 248,188 72,188"
            stroke="#c6a87c"
            strokeOpacity="0.85"
            strokeWidth="1.2"
          />
          <polyline points="72,72 96,52 272,52 248,72" stroke="#c6a87c" strokeOpacity="0.5" strokeWidth="1" />
          <polyline points="272,52 272,168 248,188" stroke="#c6a87c" strokeOpacity="0.5" strokeWidth="1" />
          {/* Brass clasp hardware */}
          <rect x="108" y="66" width="16" height="22" stroke="#dec499" strokeWidth="1.1" fill="#0f0f0f" />
          <rect x="196" y="66" width="16" height="22" stroke="#dec499" strokeWidth="1.1" fill="#0f0f0f" />
          <line x1="72" y1="104" x2="248" y2="104" stroke="#c6a87c" strokeOpacity="0.35" />
          {/* Engraved patron monogram plate */}
          <rect x="142" y="124" width="36" height="20" stroke="#c6a87c" strokeOpacity="0.65" strokeWidth="0.85" />
          <line x1="150" y1="134" x2="170" y2="134" stroke="#c6a87c" strokeOpacity="0.5" />
        </svg>
      );
  }
};

export const LookbookArchitecturalPlateSvg: React.FC<{
  motif: 'monolith' | 'drape' | 'axis' | 'pleat';
}> = ({ motif }) => {
  return (
    <svg viewBox="0 0 400 480" fill="none" className="w-full h-full" aria-hidden="true">
      <defs>
        <radialGradient id={`plate-glow-${motif}`} cx="50%" cy="42%" r="55%">
          <stop offset="0%" stopColor="#c6a87c" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#0a0a0a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="480" fill={`url(#plate-glow-${motif})`} />
      {/* Architectural margin ticks */}
      <path d="M28 40 L28 28 L40 28 M360 28 L372 28 L372 40 M28 440 L28 452 L40 452 M360 452 L372 452 L372 440" stroke="#c6a87c" strokeOpacity="0.35" strokeWidth="0.85" />

      {motif === 'monolith' && (
        <>
          <rect x="122" y="76" width="156" height="328" stroke="#c6a87c" strokeOpacity="0.55" strokeWidth="1" />
          <path d="M122 140 L200 220 L278 140" stroke="#dec499" strokeWidth="1.1" />
          <line x1="200" y1="76" x2="200" y2="404" stroke="#c6a87c" strokeOpacity="0.28" />
          <circle cx="200" cy="220" r="64" stroke="#c6a87c" strokeOpacity="0.25" strokeDasharray="3 6" />
        </>
      )}

      {motif === 'drape' && (
        <>
          <path d="M70 110 C150 180, 250 180, 330 110" stroke="#c6a87c" strokeOpacity="0.7" strokeWidth="1.1" />
          <path d="M70 155 C155 240, 245 240, 330 155" stroke="#c6a87c" strokeOpacity="0.45" strokeWidth="0.95" />
          <path d="M70 205 C160 300, 240 300, 330 205" stroke="#c6a87c" strokeOpacity="0.28" strokeWidth="0.85" />
          <line x1="200" y1="64" x2="200" y2="416" stroke="#c6a87c" strokeOpacity="0.2" />
          <rect x="164" y="290" width="72" height="96" stroke="#c6a87c" strokeOpacity="0.45" strokeWidth="0.85" />
        </>
      )}

      {motif === 'axis' && (
        <>
          <line x1="200" y1="62" x2="200" y2="418" stroke="#dec499" strokeWidth="1" />
          <polygon points="200,90 296,240 200,390 104,240" stroke="#c6a87c" strokeOpacity="0.6" strokeWidth="1" />
          <polygon points="200,136 262,240 200,344 138,240" stroke="#c6a87c" strokeOpacity="0.3" strokeWidth="0.8" />
          <line x1="76" y1="240" x2="324" y2="240" stroke="#c6a87c" strokeOpacity="0.22" />
        </>
      )}

      {motif === 'pleat' && (
        <>
          {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
            <line
              key={idx}
              x1={92 + idx * 36}
              y1={84 + (idx % 2) * 20}
              x2={92 + idx * 36}
              y2={396 - (idx % 2) * 20}
              stroke="#c6a87c"
              strokeOpacity={idx === 3 ? 0.85 : 0.35}
              strokeWidth={idx === 3 ? 1.2 : 0.85}
            />
          ))}
          <path d="M92 240 L308 240" stroke="#dec499" strokeOpacity="0.45" strokeWidth="0.9" />
        </>
      )}
    </svg>
  );
};

export const AtelierDraftingSvg: React.FC = () => (
  <svg viewBox="0 0 520 420" fill="none" className="w-full h-auto" aria-hidden="true">
    {/* Architectural golden ratio tailoring grid */}
    <rect x="24" y="24" width="472" height="372" stroke="#c6a87c" strokeOpacity="0.22" strokeWidth="0.9" />
    <line x1="260" y1="24" x2="260" y2="396" stroke="#c6a87c" strokeOpacity="0.2" strokeDasharray="4 6" />
    <line x1="24" y1="210" x2="496" y2="210" stroke="#c6a87c" strokeOpacity="0.16" />
    {/* Master pattern shoulder & sleeve drafting arcs */}
    <path
      d="M110 348 L128 118 C162 96, 214 82, 260 82 C306 82, 358 96, 392 118 L410 348"
      stroke="#c6a87c"
      strokeOpacity="0.82"
      strokeWidth="1.2"
    />
    <path
      d="M188 88 C206 154, 224 192, 260 248 C296 192, 314 154, 332 88"
      stroke="#dec499"
      strokeWidth="1.15"
    />
    {/* Precision tailoring compass arcs */}
    <circle cx="260" cy="210" r="128" stroke="#c6a87c" strokeOpacity="0.24" strokeWidth="0.85" />
    <circle cx="260" cy="210" r="68" stroke="#c6a87c" strokeOpacity="0.32" strokeDasharray="2 5" />
    {/* Seam measurements callouts */}
    <circle cx="128" cy="118" r="3" fill="#c6a87c" />
    <circle cx="392" cy="118" r="3" fill="#c6a87c" />
    <circle cx="260" cy="248" r="3.5" fill="#dec499" />
    <line x1="128" y1="118" x2="392" y2="118" stroke="#c6a87c" strokeOpacity="0.22" />
  </svg>
);
