import { BRAND_NAME } from '../data/studioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#050710]">
      <div aria-hidden="true" className="royal-prism-line h-[1.5px] w-full opacity-55" />
      <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-3 px-6 py-6 sm:flex-row lg:px-12">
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
