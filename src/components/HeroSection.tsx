import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Gamepad2, Globe } from 'lucide-react';
import {
  BRAND_NAME,
  CLIENT_WEBSITES,
  MAISON_ARTWORK,
  type AmbienceMode,
} from '../data/studioData';
import { ResilientImage } from './ResilientImage';
import { SovereignCrest } from './SovereignCrest';

interface HeroSectionProps {
  ambience: AmbienceMode;
}

export function HeroSection({ ambience }: HeroSectionProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const sapphireOpacity =
    ambience === 'sapphire' ? 'opacity-100' : ambience === 'imperial' ? 'opacity-85' : 'opacity-30';
  const crimsonOpacity =
    ambience === 'crimson' ? 'opacity-100' : ambience === 'imperial' ? 'opacity-85' : 'opacity-30';
  const goldCrownOpacity =
    ambience === 'imperial' ? 'opacity-90' : ambience === 'crimson' ? 'opacity-75' : 'opacity-65';

  const handleCopyLink = async (id: string, url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2200);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden bg-[#070913] py-10 lg:py-14"
    >
      {/* Full-Bleed Architectural Vault Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <ResilientImage
          src={MAISON_ARTWORK.heroUrl}
          alt={MAISON_ARTWORK.heroAlt}
          fallbackTitle={BRAND_NAME}
          className="h-full w-full scale-[1.02] object-cover object-center opacity-80"
        />

        {/* Balanced dark vignette preserving cathedral depth and text contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 78% 72% at 50% 48%, rgba(8, 11, 24, 0.45) 0%, rgba(7, 9, 19, 0.78) 64%, rgba(7, 9, 19, 0.96) 100%)',
          }}
        />

        {/* 24K Gold Crown Glow */}
        <div
          className={`absolute inset-x-0 top-0 h-[420px] transition-opacity duration-500 ${goldCrownOpacity}`}
          style={{
            background:
              'radial-gradient(ellipse 60% 52% at 50% 0%, rgba(242, 200, 106, 0.22), transparent 72%)',
          }}
        />

        {/* Royal Sapphire Left Atmosphere */}
        <div
          className={`absolute inset-y-0 left-0 w-3/5 transition-opacity duration-500 ${sapphireOpacity}`}
          style={{
            background:
              'radial-gradient(ellipse 66% 64% at 10% 70%, rgba(37, 99, 235, 0.34), transparent 72%)',
          }}
        />

        {/* Velvet Crimson Right Atmosphere */}
        <div
          className={`absolute inset-y-0 right-0 w-3/5 transition-opacity duration-500 ${crimsonOpacity}`}
          style={{
            background:
              'radial-gradient(ellipse 66% 64% at 90% 70%, rgba(217, 35, 75, 0.34), transparent 72%)',
          }}
        />
      </div>

      {/* Main 2-Column Asymmetric Luxury Stage */}
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-6 lg:px-12">
        <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12 lg:gap-8">
          {/* LEFT COLUMN: Top-Left Flagship Brand Card + Bottom-Left Marketing Games Card */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            {/* 1. Top-Left Corner Flagship Card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-sm border border-[#E4EAF3]/22 bg-[#080C1A]/78 p-7 shadow-[0_24px_70px_rgba(0,0,0,0.7)] backdrop-blur-md sm:p-9"
            >
              {/* Four Jewel Corner Accents */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-px -left-px h-5 w-5 border-t-2 border-l-2 border-[#60A5FA]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-px -right-px h-5 w-5 border-t-2 border-r-2 border-[#FB5878]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-px -left-px h-5 w-5 border-b-2 border-l-2 border-[#F2C86A]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-px -bottom-px h-5 w-5 border-r-2 border-b-2 border-[#E4EAF3]"
              />

              <div className="flex items-center gap-4">
                <SovereignCrest className="h-11 w-11 shrink-0 drop-shadow-[0_0_18px_rgba(242,200,106,0.3)]" />
                <p className="font-mono text-xs tracking-[0.05em] text-[#FFE4A0]">
                  Your Business · Online Income
                </p>
              </div>

              <h1 className="royal-gold-platinum-text mt-5 font-serif text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.1] font-bold tracking-[-0.015em]">
                {BRAND_NAME}
              </h1>

              <div aria-hidden="true" className="royal-prism-line mt-5 h-[1.5px] w-32 opacity-90" />

              <p className="mt-5 text-[15px] leading-[1.75] text-[#E4EAF3]">
                Own a shop, brand, or product business? We build your custom, high-converting website so you can earn online every day—at a fraction of standard market prices.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#E4EAF3]/14 pt-5 text-xs font-medium text-[#C5D0E2]">
                <span className="text-[#FFE4A0]">Far Below Market Cost</span>
                <span aria-hidden="true" className="text-[#60A5FA]/75">
                  ·
                </span>
                <span>Built for Shops &amp; Sellers</span>
                <span aria-hidden="true" className="text-[#FB5878]/75">
                  ·
                </span>
                <span>24/7 Online Sales</span>
              </div>
            </motion.div>

            {/* 2. Directly Below Left Card: Custom Brand Marketing Games */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-sm border border-[#F2C86A]/28 bg-gradient-to-br from-[#0C1023]/88 via-[#0A0D1C]/86 to-[#160A13]/88 p-7 shadow-[0_20px_60px_rgba(0,0,0,0.62)] backdrop-blur-md sm:p-8"
            >
              {/* Top Crimson-to-Gold Highlight Hairline */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#2563EB] via-[#F2C86A] to-[#D9234B]"
              />

              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.04em] text-[#FB5878]">
                    <Gamepad2 className="h-4 w-4 text-[#FFE4A0]" />
                    <span>Playable Brand Marketing</span>
                  </div>
                  <span className="font-mono text-xs text-[#A9B5C9]">
                    Automatic Reach
                  </span>
                </div>

                <h2 className="mt-4 font-serif text-2xl leading-[1.2] font-bold text-[#F7FAFF]">
                  Custom Games That Market Your Business Automatically
                </h2>

                <p className="mt-3.5 text-sm leading-[1.75] text-[#DCE4F2] sm:text-[15px]">
                  We also build engaging browser games crafted for your brand. People visit to play, return daily, and share with friends—turning pure fun into effortless, automatic marketing and loyal customers for your shop.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#E4EAF3]/14 pt-4 text-xs font-medium text-[#C5D0E2]">
                <span className="text-[#60A5FA]">High Visitor Retention</span>
                <span aria-hidden="true" className="text-[#E4EAF3]/40">
                  /
                </span>
                <span className="text-[#FFE4A0]">Organic Word-of-Mouth</span>
                <span aria-hidden="true" className="text-[#E4EAF3]/40">
                  /
                </span>
                <span className="text-[#FB5878]">Zero Extra Ad Spend</span>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Delivered Client Websites Showcase Space */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col justify-between rounded-sm border border-[#E4EAF3]/22 bg-[#080C1A]/74 p-7 shadow-[0_24px_75px_rgba(0,0,0,0.72)] backdrop-blur-md sm:p-9 lg:col-span-7"
          >
            {/* Corner Accents matching Left Card */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-px -left-px h-5 w-5 border-t-2 border-l-2 border-[#F2C86A]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-px -right-px h-5 w-5 border-t-2 border-r-2 border-[#60A5FA]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-px -left-px h-5 w-5 border-b-2 border-l-2 border-[#E4EAF3]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-px -bottom-px h-5 w-5 border-r-2 border-b-2 border-[#FB5878]"
            />

            <div>
              {/* Section Header */}
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#E4EAF3]/15 pb-5">
                <div>
                  <p className="font-mono text-xs tracking-[0.05em] text-[#60A5FA]">
                    Live Client Portfolio
                  </p>
                  <h2 className="mt-2 font-serif text-2xl font-bold text-[#F7FAFF] sm:text-3xl">
                    Websites Built &amp; Launched for the Public
                  </h2>
                </div>
                <span className="font-mono text-xs tabular-nums text-[#FFE4A0]">
                  0{CLIENT_WEBSITES.length} Live Launch
                </span>
              </div>

              <p className="mt-4 text-sm leading-[1.7] text-[#C5D0E2] sm:text-[15px]">
                Explore real websites created through {BRAND_NAME}. Every launch is built to look distinguished, load fast, and turn visitors into paying customers.
              </p>

              {/* Client Websites List — Cleanly Extensible as More Links Are Added */}
              <div className="mt-7 space-y-5">
                {CLIENT_WEBSITES.map((site) => (
                  <article
                    key={site.id}
                    className="group relative overflow-hidden rounded-sm border border-[#F2C86A]/35 bg-[#0C1226]/85 transition-colors duration-200 hover:border-[#FFE4A0]/70"
                  >
                    {/* Browser-Style Luxury Preview Frame Header */}
                    <div className="flex items-center justify-between gap-4 border-b border-[#E4EAF3]/14 bg-[#070B18] px-5 py-3.5">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Globe className="h-4 w-4 shrink-0 text-[#60A5FA]" />
                        <span className="truncate font-mono text-xs font-medium text-[#E4EAF3]">
                          {site.domain}
                        </span>
                      </div>
                      <span className="font-mono text-xs tabular-nums text-[#FFE4A0] whitespace-nowrap shrink-0">
                        Project {site.index}
                      </span>
                    </div>

                    {/* Showcase Card Body */}
                    <div className="relative p-6 sm:p-8">
                      {/* Subtle interior blue-gold-crimson ambient glow */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-65"
                        style={{
                          background:
                            'radial-gradient(circle at 88% 18%, rgba(242, 200, 106, 0.14), transparent 46%), radial-gradient(circle at 12% 88%, rgba(37, 99, 235, 0.16), transparent 48%)',
                        }}
                      />

                      <div className="relative">
                        <p className="text-xs font-medium text-[#A9B5C9]">
                          {site.category}
                        </p>

                        <h3 className="royal-gold-platinum-text mt-2 font-serif text-3xl font-bold tracking-tight sm:text-4xl">
                          {site.name}
                        </h3>

                        <p className="mt-3.5 max-w-xl text-sm leading-[1.75] text-[#DCE4F2] sm:text-[15px]">
                          {site.summary}
                        </p>

                        {/* Action Bar */}
                        <div className="mt-7 flex flex-wrap items-center gap-3.5">
                          <a
                            href={site.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2.5 rounded-sm bg-gradient-to-r from-[#F2C86A] via-[#FFE4A0] to-[#E2B24E] px-6 py-3 text-sm font-semibold text-[#070913] shadow-[0_0_24px_rgba(242,200,106,0.22)] transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                          >
                            <span>Visit Live Website</span>
                            <ArrowUpRight className="h-4 w-4" />
                          </a>

                          <button
                            type="button"
                            onClick={() => handleCopyLink(site.id, site.url)}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-[#E4EAF3]/28 bg-[#070913]/70 px-4 py-3 text-sm font-medium text-[#F1F5FA] transition-colors duration-200 hover:border-[#60A5FA] hover:text-[#FFFFFF] whitespace-nowrap shrink-0"
                          >
                            {copiedId === site.id ? (
                              <>
                                <Check className="h-4 w-4 text-[#FFE4A0]" />
                                <span>Link Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-4 w-4 text-[#A9B5C9]" />
                                <span>Copy URL</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Bottom Affordable Promise Bar inside Right Showcase */}
            <div className="mt-8 border-t border-[#E4EAF3]/15 pt-5">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <p className="text-sm font-semibold text-[#F7FAFF]">
                  Ready to put your shop or business online?
                </p>
                <p className="text-xs font-medium text-[#FFE4A0]">
                  Affordable Custom Websites · Priced Far Below Market Rates
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
