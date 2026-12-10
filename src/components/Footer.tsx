import { BRAND_NAME } from '../data/studioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 bg-[#04050A]">
      <div aria-hidden="true" className="royal-prism-line h-px w-full opacity-50" />
      <div className="mx-auto flex max-w-[1340px] flex-col items-center justify-between gap-3 px-6 py-5 sm:flex-row lg:px-12">
        <span className="royal-gold-platinum-text font-serif text-base font-bold tracking-tight">
          {BRAND_NAME}
        </span>
        <p className="text-xs text-[#8B97AD]">
          © {year} {BRAND_NAME}
        </p>
      </div>
    </footer>
  );
}
