import React, { useState } from 'react';
import { motion } from 'motion/react';
import { AtelierDraftingSvg } from './ArchitecturalSvg';
import { OrnamentalGoldFrame } from './OrnamentalGoldFrame';
import royalAtelierImg from '../assets/images/dasaram_royal_atelier_1796476003344.jpg';
import { useLanguage } from '../i18n/LanguageContext';

export const AtelierSection: React.FC = () => {
  const { t } = useLanguage();
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="atelier"
      className="luxury-section-divider py-28 md:py-36 px-6 md:px-12 bg-[#0c0c0d]"
    >
      <div className="max-w-[1320px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* Editorial Story */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-sm text-[#c6a87c] mb-4">{t.atelier.kicker}</p>
            <h2 className="font-serif text-[clamp(2.25rem,3.8vw,3.4rem)] leading-[1.08] tracking-[-0.02em] text-[#edeae4] font-normal">
              {t.atelier.heading}
            </h2>

            <div className="mt-8 space-y-6 text-[15px] leading-[1.8] text-[#a5a096] max-w-xl">
              <p>{t.atelier.p1}</p>
              <p>{t.atelier.p2}</p>
            </div>

            {/* Quiet Quantitative Craft Provenance */}
            <div className="mt-12 pt-10 luxury-rule-top grid grid-cols-1 sm:grid-cols-3 gap-8">
              {t.atelier.metrics.map((item) => (
                <div key={item.value}>
                  <div className="font-serif text-3xl text-[#e2caa0] tabular-nums">
                    {item.value}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#8f8a81]">{item.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Royal Couture Atelier Portrait in Designer Gold Ornamental Frame */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="luxury-panel-accent p-6 md:p-8 group">
              <div className="flex items-center justify-between text-xs text-[#8f8a81] pb-4 luxury-rule-bottom">
                <span>{t.atelier.vaultTitle}</span>
                <span className="text-[#c6a87c] tabular-nums">{t.atelier.vaultEdition}</span>
              </div>

              <div className="my-5 aspect-[4/3] w-full">
                {!imageError ? (
                  <OrnamentalGoldFrame>
                    <img
                      src={royalAtelierImg}
                      alt={t.atelier.vaultAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </OrnamentalGoldFrame>
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#09090b] p-6">
                    <AtelierDraftingSvg />
                  </div>
                )}
              </div>

              <div className="pt-4 luxury-rule-top flex flex-wrap items-center justify-between gap-2 text-xs text-[#8f8a81]">
                <span>{t.atelier.vaultLeftNote}</span>
                <span>{t.atelier.vaultRightNote}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
