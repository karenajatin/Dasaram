import React, { useState } from 'react';
import { Download, ArrowRight, ArrowUpRight } from 'lucide-react';
import { CollectionPiece } from '../data/dasaramData';
import { buildStaticDasaramHtml } from '../utils/staticHtmlExport';
import { useLanguage } from '../i18n/LanguageContext';
import { DEMO_EMAIL } from './FloatingContactDock';
import { SOCIAL_CHANNELS } from './FloatingSocialDock';

interface ContactFooterSectionProps {
  uploadedPieces?: CollectionPiece[];
}

export const ContactFooterSection: React.FC<ContactFooterSectionProps> = ({
  uploadedPieces = [],
}) => {
  const { t } = useLanguage();
  const [dispatchEmail, setDispatchEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [dispatchError, setDispatchError] = useState('');

  const handleDispatchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDispatchError('');
    if (!dispatchEmail.trim() || !dispatchEmail.includes('@')) {
      setDispatchError(t.contact.dispatchError);
      return;
    }
    setSubscribed(true);
    setDispatchEmail('');
  };

  const handleDownloadStaticHtml = () => {
    const html = buildStaticDasaramHtml(uploadedPieces);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'dasaram.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <section
        id="contact"
        className="luxury-section-divider py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 bg-[#0c0c0d]"
      >
        <div className="max-w-[1320px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-14">
            {/* Private Salon Addresses */}
            <div className="lg:col-span-7">
              <p className="text-xs sm:text-sm text-[#c6a87c] mb-2.5 sm:mb-3">{t.contact.kicker}</p>
              <h2 className="font-serif text-[clamp(1.85rem,7vw,2.5rem)] sm:text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] tracking-[-0.02em] text-[#edeae4] font-normal">
                {t.contact.heading}
              </h2>

              <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 pt-6 sm:pt-8 luxury-rule-top">
                {t.contact.salons.map((salon) => (
                  <div key={salon.city}>
                    <h3 className="font-serif text-xl text-[#edeae4] font-normal">{salon.city}</h3>
                    <p className="mt-1.5 sm:mt-2 text-sm text-[#9a968e] leading-relaxed">{salon.address}</p>
                    <p className="mt-1.5 sm:mt-2 text-xs text-[#7c776e]">{salon.hours}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Private Dispatch (Newsletter) */}
            <div className="lg:col-span-5 luxury-panel-accent p-5 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs sm:text-sm text-[#c6a87c] mb-2">{t.contact.dispatchKicker}</p>
                <h3 className="font-serif text-2xl text-[#edeae4] font-normal">
                  {t.contact.dispatchHeading}
                </h3>
                <p className="mt-3 text-[13.5px] sm:text-sm leading-relaxed text-[#9a968e]">
                  {t.contact.dispatchBody}
                </p>
              </div>

              {subscribed ? (
                <div className="mt-7 sm:mt-8 pt-5 luxury-rule-top text-sm text-[#e2caa0]">
                  {t.contact.dispatchSuccess}
                </div>
              ) : (
                <form onSubmit={handleDispatchSubmit} className="mt-7 sm:mt-8 space-y-3" noValidate>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <label htmlFor="dispatch-email" className="sr-only">
                      {t.contact.dispatchPlaceholder}
                    </label>
                    <input
                      id="dispatch-email"
                      type="email"
                      value={dispatchEmail}
                      onChange={(e) => setDispatchEmail(e.target.value)}
                      placeholder={t.contact.dispatchPlaceholder}
                      className="luxury-input flex-1 px-4 py-3 text-sm"
                    />
                    <button
                      type="submit"
                      className="btn-luxury-secondary w-full sm:w-auto px-6 py-3 min-h-[46px] text-sm text-[#edeae4]"
                    >
                      <span>{t.contact.subscribeButton}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#c6a87c]" />
                    </button>
                  </div>
                  {dispatchError && (
                    <p role="alert" className="text-xs text-[#e09f7d]">
                      {dispatchError}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>

          {/* Official Social Channels Strip */}
          <div className="mt-12 sm:mt-16 pt-10 sm:pt-12 luxury-rule-top">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-7">
              <div>
                <p className="text-xs sm:text-sm text-[#c6a87c]">
                  {t.quickContact.socialKicker}
                </p>
                <h3 className="mt-1.5 sm:mt-2 font-serif text-2xl md:text-3xl text-[#edeae4] font-normal">
                  {t.quickContact.socialHeading}
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-5 gap-2.5 sm:gap-3.5">
              {SOCIAL_CHANNELS.map((channel) => (
                <a
                  key={channel.id}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${channel.platform} — ${channel.handle}`}
                  className="luxury-card last:col-span-2 lg:last:col-span-1 group px-3.5 sm:px-4 py-3.5 sm:py-4 flex items-center justify-between gap-2.5 sm:gap-3 focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#e2caa0] focus-visible:outline-offset-2"
                >
                  <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                    <span className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-[3px] bg-[#161512] border border-[#c6a87c]/32 text-[#d4b689] group-hover:border-[#e2caa0]/75 group-hover:text-[#f2dfc0] transition-colors shrink-0">
                      {channel.icon}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] sm:text-xs text-[#9a968e] group-hover:text-[#c6a87c] transition-colors">
                        {channel.platform}
                      </p>
                      <p className="text-xs sm:text-sm font-medium text-[#edeae4] truncate">
                        {channel.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#7c776e] group-hover:text-[#e2caa0] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Minimal Footer & Portfolio Showcase Disclaimer */}
      <footer className="py-10 pb-24 md:py-12 md:pb-12 px-4 sm:px-6 md:px-12 bg-[#0a0a0a]">
        <div className="max-w-[1320px] mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-8">
            <div>
              <a
                href="#hero"
                className="font-serif text-2xl tracking-[0.05em] text-[#edeae4] hover:text-[#e2caa0] transition-colors"
              >
                {t.brandName}
              </a>
              <p className="mt-1.5 text-xs text-[#7c776e]">
                {t.contact.footerTagline} &copy; {new Date().getFullYear()}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs w-full md:w-auto">
              <a href="#collections" className="luxury-nav-link">
                {t.nav.collections}
              </a>
              <a href="#atelier" className="luxury-nav-link">
                {t.nav.atelier}
              </a>
              <a href="#membership" className="luxury-nav-link">
                {t.nav.membership}
              </a>
              <a href="#contact" className="luxury-nav-link">
                {t.nav.contact}
              </a>
              <a href={`mailto:${DEMO_EMAIL}`} className="luxury-nav-link">
                {DEMO_EMAIL}
              </a>

              {/* Compact Footer Social Icons */}
              <div className="flex items-center gap-2 pt-1 sm:pt-0">
                {SOCIAL_CHANNELS.map((channel) => (
                  <a
                    key={`footer-${channel.id}`}
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${channel.platform} (${channel.handle})`}
                    title={`${channel.platform} · ${channel.handle}`}
                    className="btn-luxury-icon w-9 h-9 p-0"
                  >
                    {channel.icon}
                  </a>
                ))}
              </div>

              <button
                type="button"
                onClick={handleDownloadStaticHtml}
                className="btn-luxury-secondary w-full sm:w-auto px-4 py-2.5 sm:py-2 text-xs text-[#e2caa0]"
              >
                <Download className="w-3.5 h-3.5 text-[#c6a87c]" />
                <span>{t.contact.exportHtml}</span>
              </button>
            </div>
          </div>

          {/* Non-Commercial Portfolio Showcase & Privacy Disclaimer */}
          <div className="mt-8 sm:mt-10 pt-6 sm:pt-7 luxury-rule-top">
            <div className="luxury-panel px-4 sm:px-6 py-4 sm:py-5 border border-[#c6a87c]/20">
              <p className="text-xs font-medium text-[#c6a87c]">
                {t.contact.disclaimerTitle}
              </p>
              <p className="mt-2 text-xs leading-[1.75] sm:leading-[1.8] text-[#9a968e]">
                {t.contact.disclaimerBody}
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
