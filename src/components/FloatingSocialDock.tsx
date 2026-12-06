import React, { useEffect, useRef, useState } from 'react';
import { Share2, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export interface SocialChannel {
  id: string;
  platform: string;
  handle: string;
  href: string;
  icon: React.ReactNode;
}

export const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: 'instagram',
    platform: 'Instagram',
    handle: '@karena_jatin_',
    href: 'https://www.instagram.com/karena_jatin_/',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-[17px] h-[17px]"
        aria-hidden="true"
      >
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: 'facebook',
    platform: 'Facebook',
    handle: 'Karena Jatin B.',
    href: 'https://www.facebook.com/profile.php?id=100053774930486',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-[17px] h-[17px]" aria-hidden="true">
        <path d="M13.5 21v-8.2h2.75l.42-3.2H13.5V7.56c0-.93.26-1.56 1.6-1.56h1.7V3.14c-.3-.04-1.32-.14-2.5-.14-2.48 0-4.18 1.52-4.18 4.3v2.3H7.3v3.2h2.82V21h3.38Z" />
      </svg>
    ),
  },
  {
    id: 'youtube',
    platform: 'YouTube',
    handle: '@dasevfacts',
    href: 'https://www.youtube.com/@dasevfacts',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-[17px] h-[17px]"
        aria-hidden="true"
      >
        <rect x="2.5" y="5" width="19" height="14" rx="4" />
        <polygon points="10.2 9.2 15.8 12 10.2 14.8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: 'x',
    platform: 'X',
    handle: '@JKarena16991',
    href: 'https://x.com/JKarena16991',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-[15px] h-[15px]" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
      </svg>
    ),
  },
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    handle: 'Jatin Karena',
    href: 'https://www.linkedin.com/in/jatin-karena-a48406427/',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-[17px] h-[17px]" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5a1.97 1.97 0 1 0 0 3.94 1.97 1.97 0 0 0 0-3.94ZM20.44 13.02c0-3.04-1.62-4.77-4.23-4.77-1.95 0-2.82 1.07-3.31 1.82V8.5H9.53c.04.95 0 11 0 11h3.37v-6.14c0-.33.02-.66.12-.89.26-.66.86-1.34 1.86-1.34 1.31 0 1.84 1 1.84 2.47v5.9h3.37v-6.48h.35Z" />
      </svg>
    ),
  },
];

export const FloatingSocialDock: React.FC = () => {
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (mobileRef.current && !mobileRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Desktop: Always-visible luxury vertical stack at bottom-left */}
      <aside
        aria-label={t.quickContact.socialHeading}
        className="hidden md:flex fixed bottom-6 left-6 z-40 flex-col items-start gap-2.5"
      >
        {SOCIAL_CHANNELS.map((channel) => (
          <a
            key={channel.id}
            href={channel.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${channel.platform} (${channel.handle})`}
            title={`${channel.platform} — ${channel.handle}`}
            className="group relative inline-flex items-center justify-center w-11 h-11 rounded-[3px] bg-gradient-to-b from-[#1a1815]/95 to-[#0c0c0e]/95 border border-[#c6a87c]/42 text-[#d8bf95] shadow-[inset_0_1px_0_rgba(237,234,228,0.1),0_10px_28px_-10px_rgba(0,0,0,0.88)] backdrop-blur-md transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#e2caa0]/85 hover:text-[#f2dfc0] hover:shadow-[0_10px_26px_-10px_rgba(198,168,124,0.48)] active:scale-95 focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#e2caa0] focus-visible:outline-offset-2"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-[18%] right-[18%] h-px bg-gradient-to-r from-transparent via-[#e2caa0]/65 to-transparent opacity-45 group-hover:opacity-100 transition-opacity duration-200"
            />

            <span
              aria-hidden="true"
              className="pointer-events-none inline-flex items-center gap-2 absolute left-[calc(100%+10px)] top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-[3px] bg-[#101012]/96 border border-[#c6a87c]/35 text-xs tracking-[0.04em] text-[#edeae4] whitespace-nowrap shadow-[0_12px_28px_-12px_rgba(0,0,0,0.9)] opacity-0 -translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-200"
            >
              <span className="font-medium text-[#e2caa0]">{channel.platform}</span>
              <span className="text-[#9a968e]">{channel.handle}</span>
            </span>

            {channel.icon}
          </a>
        ))}
      </aside>

      {/* Mobile: Sleek collapsible luxury social trigger at bottom-left */}
      <aside
        ref={mobileRef}
        aria-label={t.quickContact.socialHeading}
        className="md:hidden fixed bottom-4 left-4 z-40 flex flex-col items-start gap-2.5"
      >
        {mobileOpen && (
          <div className="flex flex-col items-start gap-2 mb-1">
            {SOCIAL_CHANNELS.map((channel) => (
              <a
                key={`mobile-${channel.id}`}
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                aria-label={`${channel.platform} (${channel.handle})`}
                className="inline-flex items-center gap-3 pl-3 pr-4 h-11 rounded-[3px] bg-[#121110]/96 border border-[#c6a87c]/48 text-[#edeae4] shadow-[0_14px_30px_-10px_rgba(0,0,0,0.92)] backdrop-blur-md active:scale-95 transition-transform"
              >
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-[2px] bg-[#1c1a16] border border-[#c6a87c]/30 text-[#e2caa0]">
                  {channel.icon}
                </span>
                <span className="text-xs font-medium tracking-[0.04em] text-[#e2caa0] whitespace-nowrap">
                  {channel.platform}
                </span>
              </a>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={t.quickContact.socialHeading}
          className={`relative inline-flex items-center justify-center w-12 h-12 rounded-[3px] border backdrop-blur-md transition-all duration-200 active:scale-95 focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#e2caa0] focus-visible:outline-offset-2 ${
            mobileOpen
              ? 'bg-[#171512]/96 border-[#e2caa0]/80 text-[#e2caa0]'
              : 'bg-gradient-to-b from-[#1a1815]/95 to-[#0c0c0e]/95 border-[#c6a87c]/50 text-[#d8bf95]'
          } shadow-[inset_0_1px_0_rgba(237,234,228,0.12),0_12px_28px_-10px_rgba(0,0,0,0.9)]`}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-[18%] right-[18%] h-px bg-gradient-to-r from-transparent via-[#e2caa0]/70 to-transparent opacity-70"
          />
          {mobileOpen ? (
            <X className="w-5 h-5" strokeWidth={1.85} />
          ) : (
            <Share2 className="w-[18px] h-[18px]" strokeWidth={1.85} />
          )}
        </button>
      </aside>
    </>
  );
};
