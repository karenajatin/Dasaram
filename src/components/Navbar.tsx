import { BRAND_NAME } from '../data/studioData';
import type { LegalPageId } from '../data/sitePolicies';
import { SovereignCrest } from './SovereignCrest';

interface NavbarProps {
  onCycleAmbience: () => void;
  onOpenLegalPage: (page: LegalPageId) => void;
}

export function Navbar({ onCycleAmbience, onOpenLegalPage }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#05060C]/88 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1340px] items-center justify-between gap-4 px-6 lg:h-20 lg:px-12">
        <a
          href="#top"
          className="inline-flex shrink-0 items-center gap-3 whitespace-nowrap transition-opacity duration-200 hover:opacity-90"
        >
          <SovereignCrest className="h-8 w-8 shrink-0" />
          <span className="royal-gold-platinum-text font-serif text-lg font-bold tracking-tight sm:text-2xl">
            {BRAND_NAME}
          </span>
        </a>

        {/* Primary Desktop Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          <a
            href="#inquiry-form"
            className="text-sm font-medium text-[#E4EAF3] transition-colors duration-200 hover:text-[#FFE4A0]"
          >
            Submit Business
          </a>
          <button
            type="button"
            onClick={() => onOpenLegalPage('help')}
            className="cursor-pointer text-sm font-medium text-[#C5D0E2] transition-colors duration-200 hover:text-[#FFE4A0]"
          >
            Help
          </button>
          <button
            type="button"
            onClick={() => onOpenLegalPage('contact')}
            className="cursor-pointer text-sm font-medium text-[#C5D0E2] transition-colors duration-200 hover:text-[#FFE4A0]"
          >
            Contact Us
          </button>
          <button
            type="button"
            onClick={() => onOpenLegalPage('privacy')}
            className="cursor-pointer text-sm font-medium text-[#C5D0E2] transition-colors duration-200 hover:text-[#FFE4A0]"
          >
            Privacy Policy
          </button>
        </nav>

        {/* Right Control */}
        <button
          type="button"
          onClick={onCycleAmbience}
          className="cursor-pointer rounded-sm border border-[#F2C86A]/45 bg-[#0B0F1F]/80 px-4 py-2 text-xs font-semibold text-[#F7FAFF] transition-colors duration-200 hover:border-[#FFE4A0] hover:bg-[#F2C86A] hover:text-[#05060C] whitespace-nowrap shrink-0 sm:px-5 sm:text-sm"
        >
          Shift Glow
        </button>
      </div>

      <div aria-hidden="true" className="royal-prism-line h-px w-full opacity-65" />
    </header>
  );
}
