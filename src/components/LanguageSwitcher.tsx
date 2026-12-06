import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { LANGUAGE_OPTIONS } from '../i18n/translations';

export const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const currentOption =
    LANGUAGE_OPTIONS.find((opt) => opt.code === language) ?? LANGUAGE_OPTIONS[0];

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t.nav.languageLabel}: ${currentOption.nativeLabel}`}
        className="btn-luxury-ghost px-2.5 sm:px-3.5 h-10 sm:h-auto sm:py-2 text-xs text-[#e2caa0] gap-1.5 sm:gap-2"
      >
        <Globe className="w-3.5 h-3.5 text-[#c6a87c] shrink-0" />
        <span className={`whitespace-nowrap sm:hidden ${currentOption.fontClass}`}>
          {currentOption.shortLabel}
        </span>
        <span className={`whitespace-nowrap hidden sm:inline ${currentOption.fontClass}`}>
          {currentOption.nativeLabel}
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#c6a87c] transition-transform duration-200 shrink-0 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t.nav.languageLabel}
          className="absolute right-0 mt-2 w-48 luxury-panel-accent py-1.5 z-50 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.95)]"
        >
          {LANGUAGE_OPTIONS.map((option) => {
            const isSelected = option.code === language;
            return (
              <button
                key={option.code}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  setLanguage(option.code);
                  setOpen(false);
                }}
                className={`w-full px-4 py-2.5 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#1c1812] text-[#e2caa0]'
                    : 'text-[#d4cfc6] hover:bg-[#151412] hover:text-[#edeae4]'
                }`}
              >
                <div className="flex flex-col">
                  <span className={`text-sm leading-snug ${option.fontClass}`}>
                    {option.nativeLabel}
                  </span>
                  <span className="text-[11px] text-[#8f8a81] font-sans">
                    {option.englishName}
                  </span>
                </div>
                {isSelected && <Check className="w-3.5 h-3.5 text-[#c6a87c] shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
