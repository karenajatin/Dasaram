import { useState } from 'react';
import { motion } from 'motion/react';
import { SHOWCASE_SLOTS, type ShowcaseCardSlot } from '../data/studioData';

const ACCENT_MAP: Record<
  ShowcaseCardSlot['accent'],
  { topBar: string; numberText: string; activeBorder: string }
> = {
  sapphire: {
    topBar: 'bg-gradient-to-r from-[#3B82F6] via-[#60A5FA] to-transparent',
    numberText: 'text-[#60A5FA]',
    activeBorder: 'border-[#60A5FA]/80',
  },
  gold: {
    topBar: 'bg-gradient-to-r from-[#F2C86A] via-[#FFE4A0] to-transparent',
    numberText: 'text-[#FFE4A0]',
    activeBorder: 'border-[#F2C86A]/85',
  },
  silver: {
    topBar: 'bg-gradient-to-r from-[#E4EAF3] via-[#A9B5C9] to-transparent',
    numberText: 'text-[#E4EAF3]',
    activeBorder: 'border-[#E4EAF3]/80',
  },
  crimson: {
    topBar: 'bg-gradient-to-r from-[#D9234B] via-[#FB5878] to-transparent',
    numberText: 'text-[#FB5878]',
    activeBorder: 'border-[#FB5878]/80',
  },
};

export function ShowcaseGrid() {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <section
      aria-label="Featured showcase cards"
      className="relative border-t border-[#E4EAF3]/12 pt-8 pb-14 lg:pt-9 lg:pb-16"
    >
      <div className="mx-auto max-w-[1340px] px-6 lg:px-12">
        {/* 4-4 Grid: 2 Clean Rows of 4 Luxury Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SHOWCASE_SLOTS.map((slot, idx) => {
            const style = ACCENT_MAP[slot.accent];
            const isSelected = activeId === slot.id;

            return (
              <motion.button
                key={slot.id}
                type="button"
                onClick={() => setActiveId((prev) => (prev === slot.id ? null : slot.id))}
                aria-pressed={isSelected}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: (idx % 4) * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group relative flex min-h-[155px] cursor-pointer flex-col justify-between overflow-hidden rounded-md border bg-gradient-to-br from-[#0C1124] via-[#090C19] to-[#130A14] p-5 text-left shadow-[0_18px_50px_rgba(0,0,0,0.6)] transition-all duration-200 hover:-translate-y-1 ${
                  isSelected
                    ? style.activeBorder
                    : 'border-[#E4EAF3]/18 hover:border-[#F2C86A]/55'
                }`}
              >
                {/* Top Jewel Accent Line */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] ${style.topBar}`}
                />

                {/* Top Card Header */}
                <div className="flex items-center justify-between gap-3">
                  <span className={`font-mono text-xs font-medium tabular-nums ${style.numberText}`}>
                    {slot.index}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px w-8 bg-[#E4EAF3]/20 transition-colors duration-200 group-hover:bg-[#F2C86A]/65"
                  />
                </div>

                {/* Clean Card Body Space Ready for Upcoming Content */}
                <div className="mt-auto pt-10">
                  <h3 className="font-serif text-2xl font-bold tracking-tight text-[#F7FAFF] transition-colors duration-200 group-hover:text-[#FFE4A0]">
                    {slot.title}
                  </h3>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
