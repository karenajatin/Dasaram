import React, { useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { CollectionPiece } from '../data/dasaramData';
import { GarmentArchitecturalSvg } from './ArchitecturalSvg';
import { OrnamentalGoldFrame } from './OrnamentalGoldFrame';
import { useLanguage } from '../i18n/LanguageContext';

interface PieceDrawerProps {
  piece: CollectionPiece | null;
  onClose: () => void;
  onRequestFitting: (piece: CollectionPiece) => void;
}

export const PieceDrawer: React.FC<PieceDrawerProps> = ({
  piece,
  onClose,
  onRequestFitting,
}) => {
  const { t } = useLanguage();

  useEffect(() => {
    if (!piece) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [piece, onClose]);

  if (!piece) return null;

  const localized = t.pieceTranslations[piece.id];
  const displayName = localized?.name ?? piece.name;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="piece-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl h-full bg-gradient-to-b from-[#111113] to-[#0b0b0c] border-l border-[#c6a87c]/28 shadow-[-24px_0_60px_-20px_rgba(0,0,0,0.9)] overflow-y-auto flex flex-col justify-between p-5 sm:p-8 md:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-center justify-between pb-4 sm:pb-6 luxury-rule-bottom">
            <div className="flex items-center gap-2 text-xs text-[#9a968e]">
              <span className="text-[#c6a87c] tabular-nums">{piece.edition}</span>
              <span aria-hidden="true">·</span>
              <span>{t.collections.categories[piece.category]}</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.drawer.closeLabel}
              className="btn-luxury-icon w-10 h-10 p-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-5 sm:mt-8 luxury-panel p-2 sm:p-3 flex items-center justify-center h-[300px] sm:h-[380px] md:h-[420px] overflow-hidden">
            {piece.imageUrl ? (
              <OrnamentalGoldFrame size="compact">
                <img
                  src={piece.imageUrl}
                  alt={displayName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </OrnamentalGoldFrame>
            ) : (
              <GarmentArchitecturalSvg
                variant={piece.svgVariant}
                className="w-full h-full max-w-[260px] sm:max-w-[290px]"
              />
            )}
          </div>

          <div className="mt-6 sm:mt-8 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3
              id="piece-drawer-title"
              className="font-serif text-2xl sm:text-3xl text-[#edeae4] font-normal leading-tight"
            >
              {displayName}
            </h3>
            <span className="text-base sm:text-lg text-[#e2caa0] tabular-nums whitespace-nowrap font-medium">
              {piece.price}
            </span>
          </div>

          <p className="mt-3 sm:mt-4 text-[13.5px] sm:text-sm leading-[1.72] sm:leading-[1.75] text-[#a5a096]">
            {localized?.tagline ?? piece.silhouetteNotes}
          </p>

          <dl className="mt-6 sm:mt-8 luxury-rule-top luxury-rule-bottom luxury-divider-list text-[13px] sm:text-sm">
            <div className="py-3 sm:py-3.5 flex justify-between gap-4">
              <dt className="text-[#7c776e] shrink-0">{t.drawer.textile}</dt>
              <dd className="text-[#edeae4] text-right">{piece.fabric}</dd>
            </div>
            <div className="py-3 sm:py-3.5 flex justify-between gap-4">
              <dt className="text-[#7c776e] shrink-0">{t.drawer.provenance}</dt>
              <dd className="text-[#edeae4] text-right">{piece.origin}</dd>
            </div>
            <div className="py-3 sm:py-3.5 flex justify-between gap-4">
              <dt className="text-[#7c776e] shrink-0">{t.drawer.craftsmanship}</dt>
              <dd className="text-[#edeae4] text-right tabular-nums">{piece.hours}</dd>
            </div>
            <div className="py-3 sm:py-3.5 flex justify-between gap-4">
              <dt className="text-[#7c776e] shrink-0">{t.drawer.editionRun}</dt>
              <dd className="text-[#c6a87c] text-right tabular-nums">{piece.allocation}</dd>
            </div>
          </dl>
        </div>

        <div className="sticky bottom-0 -mx-5 sm:-mx-8 md:-mx-10 px-5 sm:px-8 md:px-10 pb-2 pt-5 mt-8 bg-gradient-to-t from-[#0b0b0c] via-[#0b0b0c]/95 to-transparent luxury-rule-top flex flex-col gap-3">
          <button
            type="button"
            onClick={() => onRequestFitting(piece)}
            className="btn-luxury-primary w-full py-3.5 px-6 min-h-[48px] text-sm"
          >
            <span>{t.drawer.requestFitting}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
