import { Mail } from 'lucide-react';
import { BRAND_NAME, SUPPORT_EMAIL } from '../data/studioData';
import type { LegalPageId } from '../data/sitePolicies';
import { SovereignCrest } from './SovereignCrest';

interface FooterProps {
  onOpenLegalPage: (page: LegalPageId) => void;
}

export function Footer({ onOpenLegalPage }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 bg-[#04050A]">
      <div aria-hidden="true" className="royal-prism-line h-px w-full opacity-55" />

      <div className="mx-auto max-w-[1340px] px-6 py-12 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-6">
            <div className="inline-flex items-center gap-3">
              <SovereignCrest className="h-7 w-7 shrink-0" />
              <span className="royal-gold-platinum-text font-serif text-xl font-bold tracking-tight">
                {BRAND_NAME}
              </span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#A9B5C9]">
              Custom business websites and brand marketing games built far below market price to
              help shops, sellers, and businesses grow their online income.
            </p>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-[#93C5FD] transition-colors hover:text-[#FFE4A0]"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>{SUPPORT_EMAIL}</span>
            </a>
          </div>

          {/* Navigation & Support */}
          <div className="md:col-span-3">
            <h3 className="font-serif text-sm font-bold tracking-wide text-[#FFE4A0] uppercase">
              Studio &amp; Support
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#C5D0E2]">
              <li>
                <a href="#top" className="transition-colors hover:text-[#FFE4A0]">
                  Businesses We&apos;ve Launched
                </a>
              </li>
              <li>
                <a href="#inquiry-form" className="transition-colors hover:text-[#FFE4A0]">
                  Submit Your Business Form
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegalPage('help')}
                  className="cursor-pointer transition-colors hover:text-[#FFE4A0]"
                >
                  Help &amp; FAQ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegalPage('contact')}
                  className="cursor-pointer transition-colors hover:text-[#FFE4A0]"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Legal & Policies */}
          <div className="md:col-span-3">
            <h3 className="font-serif text-sm font-bold tracking-wide text-[#FFE4A0] uppercase">
              Legal
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#C5D0E2]">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegalPage('privacy')}
                  className="cursor-pointer transition-colors hover:text-[#FFE4A0]"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegalPage('terms')}
                  className="cursor-pointer transition-colors hover:text-[#FFE4A0]"
                >
                  Terms of Service
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegalPage('refund')}
                  className="cursor-pointer transition-colors hover:text-[#FFE4A0]"
                >
                  Refund &amp; Delivery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegalPage('cookies')}
                  className="cursor-pointer transition-colors hover:text-[#FFE4A0]"
                >
                  Cookie Notice
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#E4EAF3]/10 pt-5 text-xs text-[#8B97AD] sm:flex-row">
          <p>
            © {year} {BRAND_NAME}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenLegalPage('privacy')}
              className="cursor-pointer hover:text-[#FFE4A0]"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegalPage('terms')}
              className="cursor-pointer hover:text-[#FFE4A0]"
            >
              Terms
            </button>
            <button
              type="button"
              onClick={() => onOpenLegalPage('help')}
              className="cursor-pointer hover:text-[#FFE4A0]"
            >
              Help
            </button>
            <button
              type="button"
              onClick={() => onOpenLegalPage('contact')}
              className="cursor-pointer hover:text-[#FFE4A0]"
            >
              Contact
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
