import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Clock,
  Cookie,
  FileText,
  HelpCircle,
  Mail,
  MessageSquare,
  RotateCcw,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  COOKIE_SECTIONS,
  HELP_FAQS,
  POLICY_META,
  PRIVACY_SECTIONS,
  REFUND_SECTIONS,
  TERMS_SECTIONS,
  type LegalPageId,
  type PolicySection,
} from '../data/sitePolicies';
import { BRAND_NAME, SUPPORT_EMAIL } from '../data/studioData';

interface LegalInfoModalProps {
  activePage: LegalPageId | null;
  onSelectPage: (page: LegalPageId) => void;
  onClose: () => void;
  onJumpToForm: () => void;
}

const NAV_TABS: { id: LegalPageId; label: string; icon: typeof ShieldCheck }[] = [
  { id: 'help', label: 'Help & FAQ', icon: HelpCircle },
  { id: 'contact', label: 'Contact Us', icon: MessageSquare },
  { id: 'privacy', label: 'Privacy Policy', icon: ShieldCheck },
  { id: 'terms', label: 'Terms of Service', icon: FileText },
  { id: 'refund', label: 'Refund & Delivery', icon: RotateCcw },
  { id: 'cookies', label: 'Cookie Notice', icon: Cookie },
];

function SectionList({ sections }: { sections: PolicySection[] }) {
  return (
    <div className="space-y-6">
      {sections.map((section) => (
        <div
          key={section.heading}
          className="rounded-md border border-[#E4EAF3]/12 bg-[#0B1022] p-5"
        >
          <h3 className="font-serif text-lg font-bold text-[#FFE4A0]">{section.heading}</h3>
          <div className="mt-2.5 space-y-2.5 text-sm leading-relaxed text-[#D7E0EE]">
            {section.body.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function LegalInfoModal({
  activePage,
  onSelectPage,
  onClose,
  onJumpToForm,
}: LegalInfoModalProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);

  useEffect(() => {
    if (!activePage) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activePage, onClose]);

  if (!activePage) return null;

  const meta = POLICY_META[activePage];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-md border border-[#E4EAF3]/22 bg-[#070B18] text-[#F1F5FA] shadow-[0_32px_90px_rgba(0,0,0,0.85)]">
        <div
          aria-hidden="true"
          className="royal-prism-line absolute inset-x-0 top-0 h-[2px] opacity-90"
        />

        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E4EAF3]/14 px-6 py-5">
          <div>
            <h2
              id="legal-modal-title"
              className="royal-gold-platinum-text font-serif text-2xl font-bold"
            >
              {meta.title}
            </h2>
            <p className="mt-1 text-xs text-[#A9B5C9] sm:text-sm">{meta.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-[#E4EAF3]/20 bg-[#0C1226] text-[#D7E0EE] transition-colors hover:border-[#FFE4A0] hover:text-[#FFE4A0]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Quick Switcher Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto border-b border-[#E4EAF3]/12 bg-[#050814] px-6 py-2.5">
          {NAV_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activePage === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectPage(tab.id)}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-sm border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-[#F2C86A] bg-[#F2C86A]/18 text-[#FFE4A0]'
                    : 'border-transparent text-[#A9B5C9] hover:border-[#E4EAF3]/20 hover:text-[#F7FAFF]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activePage === 'privacy' && <SectionList sections={PRIVACY_SECTIONS} />}
          {activePage === 'terms' && <SectionList sections={TERMS_SECTIONS} />}
          {activePage === 'refund' && <SectionList sections={REFUND_SECTIONS} />}
          {activePage === 'cookies' && <SectionList sections={COOKIE_SECTIONS} />}

          {activePage === 'help' && (
            <div className="space-y-3">
              {HELP_FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={faq.question}
                    className="overflow-hidden rounded-md border border-[#E4EAF3]/15 bg-[#0B1022]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#101730]"
                    >
                      <span className="font-serif text-base font-bold text-[#F7FAFF]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#FFE4A0] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#E4EAF3]/10 px-5 py-4 text-sm leading-relaxed text-[#D7E0EE]">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-md border border-[#F2C86A]/35 bg-[#0B1022] p-5">
                <div>
                  <h3 className="font-serif text-base font-bold text-[#FFE4A0]">
                    Ready to launch your business online?
                  </h3>
                  <p className="mt-1 text-xs text-[#C5D0E2]">
                    Submit your shop details in under 60 seconds and we will call or email you back.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onJumpToForm}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-[#FFE4A0] bg-[#F2C86A] px-4 py-2 text-xs font-bold text-[#05060C] hover:opacity-90"
                >
                  <span>Go to Inquiry Form</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}

          {activePage === 'contact' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-md border border-[#E4EAF3]/15 bg-[#0B1022] p-5">
                  <div className="flex items-center gap-2.5 text-[#FFE4A0]">
                    <Mail className="h-5 w-5" />
                    <h3 className="font-serif text-lg font-bold">Direct Studio Email</h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#C5D0E2]">
                    For project inquiries, custom quotes, website updates, or data privacy requests:
                  </p>
                  <a
                    href={`mailto:${SUPPORT_EMAIL}`}
                    className="mt-3 inline-block font-mono text-sm font-semibold text-[#93C5FD] underline underline-offset-4 hover:text-[#FFE4A0]"
                  >
                    {SUPPORT_EMAIL}
                  </a>
                </div>

                <div className="rounded-md border border-[#E4EAF3]/15 bg-[#0B1022] p-5">
                  <div className="flex items-center gap-2.5 text-[#60A5FA]">
                    <Clock className="h-5 w-5" />
                    <h3 className="font-serif text-lg font-bold text-[#F7FAFF]">
                      Support Hours &amp; Response
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#C5D0E2]">
                    Monday to Saturday, 9:30 AM – 8:00 PM IST.
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#D7E0EE]">
                    Every inquiry submitted through our Business Registration Form is reviewed
                    directly by the {BRAND_NAME} studio owner, with typical replies within 24 hours.
                  </p>
                </div>
              </div>

              <div className="rounded-md border border-[#F2C86A]/40 bg-gradient-to-br from-[#0F152B] via-[#0A0E1E] to-[#170B16] p-6">
                <h3 className="font-serif text-xl font-bold text-[#FFE4A0]">
                  Fastest Way to Get Started
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#D7E0EE]">
                  Submit your Shop/Business Name, Owner Name, Mobile Number, Email, and Address
                  using our dedicated form. Your submission enters our live database immediately so
                  we can call you with a tailored website or marketing game proposal.
                </p>
                <button
                  type="button"
                  onClick={onJumpToForm}
                  className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-sm border border-[#FFE4A0] bg-[#F2C86A] px-5 py-2.5 text-sm font-bold text-[#05060C] transition-opacity hover:opacity-90"
                >
                  <span>Open Business Inquiry Form</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          <p className="mt-6 border-t border-[#E4EAF3]/10 pt-4 text-xs text-[#8B97AD]">
            Last updated: {meta.lastUpdated} • {BRAND_NAME}
          </p>
        </div>
      </div>
    </div>
  );
}
