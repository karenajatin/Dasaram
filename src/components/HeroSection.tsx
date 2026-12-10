import { motion } from 'motion/react';
import { ArrowUpRight, Gamepad2 } from 'lucide-react';
import {
  BRAND_NAME,
  CLIENT_WEBSITES,
  SIGNATURE_VISUAL,
  type AmbienceMode,
} from '../data/studioData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  ambience: AmbienceMode;
}

export function HeroSection({ ambience }: HeroSectionProps) {
  const sapphireOpacity =
    ambience === 'sapphire' ? 'opacity-100' : ambience === 'imperial' ? 'opacity-80' : 'opacity-25';
  const crimsonOpacity =
    ambience === 'crimson' ? 'opacity-100' : ambience === 'imperial' ? 'opacity-80' : 'opacity-25';
  const goldOpacity =
    ambience === 'imperial' ? 'opacity-85' : ambience === 'crimson' ? 'opacity-75' : 'opacity-65';

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-7 pb-8 lg:pt-9 lg:pb-10"
    >
      {/* Subtle Ambient Horizon Lighting (Layered cleanly behind foreground cards) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className={`absolute inset-x-0 top-0 h-[460px] transition-opacity duration-500 ${goldOpacity}`}
          style={{
            background:
              'radial-gradient(ellipse 58% 50% at 50% -5%, rgba(242, 200, 106, 0.16), transparent 72%)',
          }}
        />
        <div
          className={`absolute inset-y-0 left-0 w-3/5 transition-opacity duration-500 ${sapphireOpacity}`}
          style={{
            background:
              'radial-gradient(ellipse 65% 65% at 5% 40%, rgba(37, 99, 235, 0.24), transparent 72%)',
          }}
        />
        <div
          className={`absolute inset-y-0 right-0 w-3/5 transition-opacity duration-500 ${crimsonOpacity}`}
          style={{
            background:
              'radial-gradient(ellipse 65% 65% at 95% 65%, rgba(217, 35, 75, 0.24), transparent 72%)',
          }}
        />
      </div>

      {/* Clean, Spacious 12-Column Luxury Layout */}
      <div className="relative z-10 mx-auto w-full max-w-[1340px] px-6 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* LEFT SIDE: Open Flagship Brand Identity + Compact Marketing Games Card */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl"
            >
              <h1 className="royal-gold-platinum-text font-serif text-[clamp(2.55rem,4.8vw,4.25rem)] leading-[1.06] font-bold tracking-[-0.02em] drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
                {BRAND_NAME}
              </h1>

              <div aria-hidden="true" className="royal-prism-line mt-6 h-[2px] w-32 opacity-90" />

              <p className="mt-6 text-lg leading-[1.7] font-medium text-[#F1F5FA] drop-shadow-[0_2px_14px_rgba(0,0,0,0.65)] sm:text-xl">
                Custom websites for shops and businesses to earn online—built far below market price.
              </p>
            </motion.div>

            {/* Bottom-Left: Sleek Compact Marketing Games Card (Opaque so glow stays strictly behind) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-xl overflow-hidden rounded-md border border-[#F2C86A]/32 bg-gradient-to-br from-[#0C1124] via-[#090C19] to-[#180A14] p-6 shadow-[0_20px_55px_rgba(0,0,0,0.65)] sm:p-7"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#3B82F6] via-[#F2C86A] to-[#F43F5E]"
              />

              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#F2C86A]/35 bg-[#F2C86A]/10 text-[#FFE4A0]">
                  <Gamepad2 className="h-4 w-4" />
                </span>
                <h2 className="font-serif text-xl font-bold text-[#F7FAFF] sm:text-2xl">
                  Brand Marketing Games
                </h2>
              </div>

              <p className="mt-3.5 text-[15px] leading-[1.7] text-[#D7E0EE]">
                We also build custom games for your business—people come to play and market your brand automatically.
              </p>
            </motion.div>
          </div>

          {/* RIGHT SIDE: Businesses We've Launched + Compact Client Card + Luxury Visual */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-5 lg:col-span-6"
          >
            <div className="flex items-end justify-between gap-4 border-b border-[#E4EAF3]/18 pb-4">
              <h2 className="font-serif text-2xl font-bold text-[#F7FAFF] drop-shadow-[0_2px_14px_rgba(0,0,0,0.65)] sm:text-3xl">
                Businesses We&apos;ve Launched
              </h2>
              <span className="font-mono text-xs tabular-nums text-[#FFE4A0]">
                0{CLIENT_WEBSITES.length} Live
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {CLIENT_WEBSITES.map((site) => (
                <a
                  key={site.id}
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex flex-col justify-between overflow-hidden rounded-md border border-[#F2C86A]/38 bg-gradient-to-br from-[#0E142A] via-[#090D1C] to-[#180B15] p-5 shadow-[0_16px_45px_rgba(0,0,0,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FFE4A0]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#3B82F6] via-[#FFE4A0] to-[#F43F5E] opacity-75 transition-opacity duration-200 group-hover:opacity-100"
                  />

                  <div className="flex items-start justify-between gap-3">
                    <h3 className="royal-gold-platinum-text font-serif text-2xl font-bold tracking-tight">
                      {site.name}
                    </h3>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[#F2C86A]/35 bg-[#F2C86A]/10 text-[#FFE4A0] transition-colors duration-200 group-hover:bg-[#F2C86A] group-hover:text-[#05060C]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <p className="mt-4 truncate font-mono text-xs text-[#A9B5C9] transition-colors duration-200 group-hover:text-[#F7FAFF]">
                    {site.domain}
                  </p>
                </a>
              ))}
            </div>

            <div className="relative overflow-hidden rounded-md border border-[#E4EAF3]/18 bg-[#080B16] shadow-[0_24px_65px_rgba(0,0,0,0.7)]">
              <div className="aspect-[24/9] max-h-[185px] w-full overflow-hidden">
                <ResilientImage
                  src={SIGNATURE_VISUAL.imageUrl}
                  alt={SIGNATURE_VISUAL.imageAlt}
                  fallbackTitle={BRAND_NAME}
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05060C]/65 via-transparent to-transparent"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
