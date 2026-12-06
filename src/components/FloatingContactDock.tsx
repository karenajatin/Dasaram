import React from 'react';
import { Phone, Mail } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

// Explicitly non-routable / RFC-reserved demo contact values so no real person is called, messaged, or emailed.
export const DEMO_PHONE_RAW = '+910000000000';
export const DEMO_PHONE_DISPLAY = '+91 00000 00000';
export const DEMO_WHATSAPP_DIGITS = '910000000000';
export const DEMO_EMAIL = 'demo@dasaram.example';

const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-[18px] h-[18px]' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M20.5 11.6a8.5 8.5 0 0 1-12.55 7.47L3.5 20.5l1.48-4.3A8.5 8.5 0 1 1 20.5 11.6Z" />
    <path d="M9.4 8.9c.2-.4.4-.4.65-.4h.5c.18 0 .4.07.52.35l.7 1.65c.12.28.05.5-.12.68l-.48.52c-.12.14-.15.32-.04.5.42.7 1.04 1.38 1.82 1.85.18.11.38.09.53-.06l.52-.55c.17-.18.42-.24.68-.12l1.62.74c.28.13.34.34.34.55v.48c0 .25-.02.48-.44.72-.48.27-1.45.55-2.64.2-1.64-.48-3.36-1.88-4.38-3.68-.72-1.26-.88-2.32-.78-2.9.04-.24.18-.42.32-.53Z" />
  </svg>
);

export const FloatingContactDock: React.FC = () => {
  const { t } = useLanguage();

  const whatsappMessage = encodeURIComponent(t.quickContact.whatsappPrefill);
  const emailSubject = encodeURIComponent(t.quickContact.emailSubject);
  const emailBody = encodeURIComponent(t.quickContact.emailBody);

  const actions = [
    {
      id: 'whatsapp',
      label: t.quickContact.whatsapp,
      detail: DEMO_PHONE_DISPLAY,
      href: `https://wa.me/${DEMO_WHATSAPP_DIGITS}?text=${whatsappMessage}`,
      external: true,
      icon: <WhatsAppIcon className="w-[18px] h-[18px]" />,
      accentClass:
        'hover:border-[#6ec997]/70 hover:text-[#a8ecc5] hover:shadow-[0_10px_26px_-10px_rgba(78,192,129,0.42)]',
    },
    {
      id: 'call',
      label: t.quickContact.call,
      detail: DEMO_PHONE_DISPLAY,
      href: `tel:${DEMO_PHONE_RAW}`,
      external: false,
      icon: <Phone className="w-[17px] h-[17px]" strokeWidth={1.75} aria-hidden="true" />,
      accentClass:
        'hover:border-[#e2caa0]/85 hover:text-[#f2dfc0] hover:shadow-[0_10px_26px_-10px_rgba(198,168,124,0.48)]',
    },
    {
      id: 'email',
      label: t.quickContact.email,
      detail: DEMO_EMAIL,
      href: `mailto:${DEMO_EMAIL}?subject=${emailSubject}&body=${emailBody}`,
      external: false,
      icon: <Mail className="w-[17px] h-[17px]" strokeWidth={1.75} aria-hidden="true" />,
      accentClass:
        'hover:border-[#e2caa0]/85 hover:text-[#f2dfc0] hover:shadow-[0_10px_26px_-10px_rgba(198,168,124,0.48)]',
    },
  ];

  return (
    <aside
      aria-label={t.quickContact.dockAriaLabel}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2 sm:gap-2.5"
    >
      {actions.map((action) => (
        <a
          key={action.id}
          href={action.href}
          target={action.external ? '_blank' : undefined}
          rel={action.external ? 'noopener noreferrer' : undefined}
          aria-label={`${action.label} (${action.detail})`}
          title={`${action.label} — ${action.detail}`}
          className={`group relative inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-[3px] bg-gradient-to-b from-[#1a1815]/95 to-[#0c0c0e]/95 border border-[#c6a87c]/42 text-[#d8bf95] shadow-[inset_0_1px_0_rgba(237,234,228,0.1),0_10px_28px_-10px_rgba(0,0,0,0.88)] backdrop-blur-md transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 active:scale-95 focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#e2caa0] focus-visible:outline-offset-2 ${action.accentClass}`}
        >
          {/* Subtle champagne top-edge glint */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-[18%] right-[18%] h-px bg-gradient-to-r from-transparent via-[#e2caa0]/65 to-transparent opacity-45 group-hover:opacity-100 transition-opacity duration-200"
          />

          {/* Desktop hover label tooltip (revealed smoothly to the left) */}
          <span
            aria-hidden="true"
            className="pointer-events-none hidden sm:inline-flex items-center gap-2 absolute right-[calc(100%+10px)] top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-[3px] bg-[#101012]/96 border border-[#c6a87c]/35 text-xs tracking-[0.04em] text-[#edeae4] whitespace-nowrap shadow-[0_12px_28px_-12px_rgba(0,0,0,0.9)] opacity-0 translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-200"
          >
            <span className="font-medium text-[#e2caa0]">{action.label}</span>
          </span>

          {action.icon}
        </a>
      ))}
    </aside>
  );
};
