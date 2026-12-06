import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface MembershipSectionProps {
  preselectedNote?: string;
}

export const MembershipSection: React.FC<MembershipSectionProps> = ({ preselectedNote = '' }) => {
  const { t } = useLanguage();
  const [selectedTier, setSelectedTier] = useState<'member' | 'inner-circle'>('inner-circle');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [city, setCity] = useState('Milan');
  const [note, setNote] = useState(preselectedNote);
  const [formError, setFormError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  React.useEffect(() => {
    if (preselectedNote) {
      setNote(preselectedNote);
      setSubmittedRef(null);
    }
  }, [preselectedNote]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const digitsOnly = mobileNumber.replace(/\D/g, '');
    if (!fullName.trim() || !email.trim() || !email.includes('@') || digitsOnly.length < 7) {
      setFormError(t.membership.validationError);
      return;
    }

    const code = `DSR-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setSubmittedRef(code);
  };

  return (
    <section
      id="membership"
      className="luxury-section-divider py-16 sm:py-24 md:py-36 px-4 sm:px-6 md:px-12 bg-[#0a0a0a]"
    >
      <div className="max-w-[1320px] mx-auto">
        <div className="max-w-2xl pb-10 sm:pb-16">
          <p className="text-xs sm:text-sm text-[#c6a87c] mb-2.5 sm:mb-3">{t.membership.kicker}</p>
          <h2 className="font-serif text-[clamp(1.85rem,7vw,2.6rem)] sm:text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.1] sm:leading-[1.08] tracking-[-0.02em] text-[#edeae4] font-normal">
            {t.membership.heading}
          </h2>
          <p className="mt-4 sm:mt-5 text-[14.5px] sm:text-[15px] leading-[1.72] sm:leading-[1.75] text-[#9a968e]">
            {t.membership.subtitle}
          </p>
        </div>

        {/* Two Stark Architectural Tier Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {t.membership.tiers.map((tier, idx) => {
            const isSelected = selectedTier === tier.id;
            const isInner = tier.id === 'inner-circle';
            return (
              <motion.div
                key={tier.id}
                data-selected={isSelected}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="luxury-card p-6 sm:p-8 md:p-11 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-xs text-[#8f8a81]">
                    <span className="text-[#c6a87c]">{tier.allocation}</span>
                    <span className="tabular-nums text-[#edeae4] text-sm font-medium">{tier.annualDues}</span>
                  </div>

                  <h3 className="mt-3 sm:mt-4 font-serif text-2xl sm:text-3xl md:text-4xl text-[#edeae4] font-normal">
                    {tier.name}
                  </h3>

                  <p className="mt-3 sm:mt-4 text-[13.5px] sm:text-sm leading-[1.72] sm:leading-[1.75] text-[#9a968e]">{tier.summary}</p>

                  <ul className="mt-6 sm:mt-8 pt-6 sm:pt-7 luxury-rule-top space-y-3.5 sm:space-y-4">
                    {tier.privileges.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-[13.5px] sm:text-sm text-[#d4cfc6]">
                        <span className="mt-1 text-[#c6a87c] shrink-0" aria-hidden="true">
                          <Check className="w-3.5 h-3.5" />
                        </span>
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 sm:mt-10 pt-5 sm:pt-6 luxury-rule-top">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedTier(tier.id);
                      document
                        .getElementById('membership-application')
                        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }}
                    className={`${
                      isInner ? 'btn-luxury-primary' : 'btn-luxury-secondary'
                    } w-full py-3.5 px-6 min-h-[48px] text-sm`}
                  >
                    {isSelected ? tier.selectedLabel : tier.selectLabel}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Request Private Admission & Fitting Form */}
        <div
          id="membership-application"
          className="mt-10 sm:mt-14 luxury-panel p-5 sm:p-8 md:p-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10">
            <div className="lg:col-span-5">
              <p className="text-xs sm:text-sm text-[#c6a87c] mb-2.5 sm:mb-3">{t.membership.formKicker}</p>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#edeae4] font-normal">
                {t.membership.formHeading}
              </h3>
              <p className="mt-3 sm:mt-4 text-[13.5px] sm:text-sm leading-[1.72] sm:leading-[1.75] text-[#9a968e]">
                {t.membership.formDescription}
              </p>
              <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 luxury-rule-top text-xs text-[#8f8a81] space-y-2">
                <div>{t.membership.directInquiries}</div>
                <div>{t.membership.privateLine}</div>
              </div>
            </div>

            <div className="lg:col-span-7">
              {submittedRef ? (
                <div className="luxury-panel-accent p-8">
                  <p className="text-xs text-[#c6a87c] tabular-nums">
                    {t.membership.successRefPrefix} {submittedRef}
                  </p>
                  <h4 className="mt-3 font-serif text-2xl text-[#edeae4] font-normal">
                    {t.membership.successHeading}
                  </h4>
                  <p className="mt-3 text-sm leading-[1.75] text-[#a5a096]">
                    {t.membership.successBody(fullName, city, mobileNumber, email)}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setFullName('');
                      setEmail('');
                      setMobileNumber('');
                      setNote('');
                    }}
                    className="btn-luxury-secondary mt-6 px-5 py-2.5 text-xs text-[#e2caa0]"
                  >
                    {t.membership.submitAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="member-name" className="block text-xs text-[#9a968e] mb-2">
                        {t.membership.fullNameLabel}
                      </label>
                      <input
                        id="member-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={t.membership.fullNamePlaceholder}
                        className="luxury-input px-4 py-3 text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="member-email" className="block text-xs text-[#9a968e] mb-2">
                        {t.membership.emailLabel}
                      </label>
                      <input
                        id="member-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.membership.emailPlaceholder}
                        className="luxury-input px-4 py-3 text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="member-mobile" className="block text-xs text-[#9a968e] mb-2">
                        {t.membership.mobileLabel}
                      </label>
                      <input
                        id="member-mobile"
                        type="tel"
                        required
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value)}
                        placeholder={t.membership.mobilePlaceholder}
                        className="luxury-input px-4 py-3 text-sm tabular-nums"
                      />
                    </div>
                    <div>
                      <label htmlFor="member-city" className="block text-xs text-[#9a968e] mb-2">
                        {t.membership.preferredSalonLabel}
                      </label>
                      <select
                        id="member-city"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="luxury-input px-4 py-3 text-sm"
                      >
                        {t.membership.salons.map((salon) => (
                          <option key={salon.value} value={salon.value}>
                            {salon.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="member-note" className="block text-xs text-[#9a968e] mb-2">
                      {t.membership.noteLabel}
                    </label>
                    <textarea
                      id="member-note"
                      rows={3}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder={t.membership.notePlaceholder}
                      className="luxury-input px-4 py-3 text-sm resize-none"
                    />
                  </div>

                  {formError && (
                    <p role="alert" className="text-xs text-[#e09f7d]">
                      {formError}
                    </p>
                  )}

                  <div className="pt-2 space-y-3">
                    <div className="flex flex-col-reverse sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3 sm:gap-4">
                      <span className="text-xs text-[#7c776e]">
                        {t.membership.confidentialNote}
                      </span>
                      <button
                        type="submit"
                        className="btn-luxury-primary w-full sm:w-auto px-8 py-3.5 min-h-[48px] text-sm"
                      >
                        {t.membership.submitButton}
                      </button>
                    </div>
                    <p className="text-xs text-[#c6a87c] sm:text-right">
                      {t.membership.teamContactNote}
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Attributable Press & Patron Notes (Claim-to-Proof Adjacency) */}
        <div className="mt-14 sm:mt-20 pt-10 sm:pt-16 luxury-rule-top">
          <p className="text-xs sm:text-sm text-[#c6a87c] mb-7 sm:mb-10">{t.membership.pressHeading}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {t.membership.quotes.map((item) => (
              <figure key={item.id} className="flex flex-col justify-between">
                <blockquote className="font-serif text-lg sm:text-xl leading-relaxed text-[#dfd9cf] italic">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 sm:mt-6 pt-4 luxury-rule-top text-xs text-[#8f8a81]">
                  <div className="text-[#edeae4] font-medium">{item.author}</div>
                  <div className="mt-0.5">
                    {item.role} · {item.organization}
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
