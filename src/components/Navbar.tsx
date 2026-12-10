import { BRAND_NAME } from '../data/studioData';

interface NavbarProps {
  onCycleAmbience: () => void;
}

export function Navbar({ onCycleAmbience }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#070913]/88 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-8 px-6 lg:h-20 lg:px-12">
        <a
          href="#top"
          className="royal-gold-platinum-text font-serif text-xl font-bold tracking-tight transition-opacity duration-200 hover:opacity-90 whitespace-nowrap shrink-0 sm:text-2xl"
        >
          {BRAND_NAME}
        </a>

        <button
          type="button"
          onClick={onCycleAmbience}
          className="cursor-pointer rounded-sm border border-[#F2C86A]/65 bg-gradient-to-r from-[#2563EB]/25 via-[#F2C86A]/18 to-[#D9234B]/25 px-4 py-2 text-xs font-semibold text-[#F7FAFF] transition-colors duration-200 hover:border-[#FFE4A0] hover:bg-[#F2C86A] hover:text-[#070913] whitespace-nowrap shrink-0 sm:px-5 sm:py-2.5 sm:text-sm"
        >
          Shift Lighting
        </button>
      </div>

      <div aria-hidden="true" className="royal-prism-line h-[1.5px] w-full opacity-75" />
    </header>
  );
}
