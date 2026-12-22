import { type FormEvent, useState } from 'react';
import {
  Building2,
  Check,
  CheckCircle2,
  Gamepad2,
  Globe,
  Loader2,
  Phone,
  Send,
  Sparkles,
  User,
} from 'lucide-react';
import {
  INQUIRY_LIMITS,
  type InquiryServiceType,
} from '../data/inquiryLimits';
import type { LegalPageId } from '../data/sitePolicies';

interface BusinessInquiryFormProps {
  onOpenLegalPage: (page: LegalPageId) => void;
}

interface FormValues {
  businessName: string;
  ownerName: string;
  mobileNumber: string;
  serviceType: InquiryServiceType;
  notes: string;
}

type FieldErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  businessName: '',
  ownerName: '',
  mobileNumber: '',
  serviceType: 'website',
  notes: '',
};

const SERVICE_OPTIONS: {
  id: InquiryServiceType;
  label: string;
  icon: typeof Globe;
}[] = [
  { id: 'website', label: 'Custom Website', icon: Globe },
  { id: 'marketing_game', label: 'Marketing Game', icon: Gamepad2 },
  { id: 'both', label: 'Website + Game', icon: Sparkles },
];

const KEY_HIGHLIGHTS = [
  'Built far below market price',
  'Mobile-ready & Google SEO optimized',
  'Fast launch with complete setup support',
];

function validateValues(values: FormValues): FieldErrors {
  const errors: FieldErrors = {};

  const businessName = values.businessName.trim();
  if (businessName.length < INQUIRY_LIMITS.businessName.min) {
    errors.businessName = 'Enter your shop or business name (at least 2 characters).';
  } else if (businessName.length > INQUIRY_LIMITS.businessName.max) {
    errors.businessName = `Maximum ${INQUIRY_LIMITS.businessName.max} characters allowed.`;
  }

  const ownerName = values.ownerName.trim();
  if (ownerName.length < INQUIRY_LIMITS.ownerName.min) {
    errors.ownerName = 'Enter the owner name (at least 2 characters).';
  } else if (ownerName.length > INQUIRY_LIMITS.ownerName.max) {
    errors.ownerName = `Maximum ${INQUIRY_LIMITS.ownerName.max} characters allowed.`;
  }

  const mobileNumber = values.mobileNumber.trim();
  if (
    mobileNumber.length < INQUIRY_LIMITS.mobileNumber.min ||
    mobileNumber.length > INQUIRY_LIMITS.mobileNumber.max ||
    !INQUIRY_LIMITS.mobileNumber.pattern.test(mobileNumber)
  ) {
    errors.mobileNumber = 'Enter a valid mobile number (7–20 digits).';
  }

  if (values.notes.trim().length > INQUIRY_LIMITS.notes.max) {
    errors.notes = `Keep notes under ${INQUIRY_LIMITS.notes.max} characters.`;
  }

  return errors;
}

export function BusinessInquiryForm({ onOpenLegalPage }: BusinessInquiryFormProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<{
    referenceId: string;
    businessName: string;
    ownerName: string;
  } | null>(null);

  const handleFieldChange = <K extends keyof FormValues>(field: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateValues(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    const payload = {
      businessName: values.businessName.trim().slice(0, INQUIRY_LIMITS.businessName.max),
      ownerName: values.ownerName.trim().slice(0, INQUIRY_LIMITS.ownerName.max),
      mobileNumber: values.mobileNumber.trim().slice(0, INQUIRY_LIMITS.mobileNumber.max),
      serviceType: values.serviceType,
      notes: values.notes.trim().slice(0, INQUIRY_LIMITS.notes.max),
    };

    let firebaseMod: typeof import('../firebase') | null = null;
    try {
      firebaseMod = await import('../firebase');
      const referenceId = await firebaseMod.submitBusinessInquiry(payload);
      setSubmittedRecord({
        referenceId,
        businessName: payload.businessName,
        ownerName: payload.ownerName,
      });
      setValues(INITIAL_VALUES);
      setErrors({});
    } catch (error) {
      if (firebaseMod) {
        try {
          firebaseMod.handleFirestoreError(
            error,
            firebaseMod.OperationType.CREATE,
            'inquiries',
          );
        } catch (wrappedError) {
          const msg = wrappedError instanceof Error ? wrappedError.message : '';
          if (msg.includes('Quota exceeded')) {
            setSubmitError(
              'Daily submission limit reached temporarily. Please email us via Contact Us.',
            );
          } else {
            setSubmitError('Could not submit right now. Please check your details and try again.');
          }
        }
      } else {
        setSubmitError('Could not submit right now. Please check your connection and try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="inquiry-form"
      aria-labelledby="inquiry-heading"
      className="relative scroll-mt-24 border-t border-[#E4EAF3]/12 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1340px] px-6 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Side — Concise Essentials Only */}
          <div className="lg:col-span-5">
            <h2
              id="inquiry-heading"
              className="royal-gold-platinum-text font-serif text-3xl leading-[1.14] font-bold tracking-[-0.015em] sm:text-4xl"
            >
              Start Your Business Website
            </h2>

            <div aria-hidden="true" className="royal-prism-line mt-5 h-[2px] w-24 opacity-90" />

            <p className="mt-5 text-base leading-relaxed text-[#D7E0EE]">
              Submit your shop details and mobile number. We will call you directly with a simple,
              affordable plan.
            </p>

            <ul className="mt-8 space-y-4">
              {KEY_HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-medium text-[#F1F5FA]">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-sm border border-[#F2C86A]/45 bg-[#F2C86A]/12 text-[#FFE4A0]">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-5 text-xs font-medium text-[#A9B5C9]">
              <button
                type="button"
                onClick={() => onOpenLegalPage('help')}
                className="cursor-pointer text-[#E4EAF3] underline decoration-[#60A5FA]/50 underline-offset-4 transition-colors hover:text-[#FFE4A0]"
              >
                Help &amp; FAQ
              </button>
              <button
                type="button"
                onClick={() => onOpenLegalPage('privacy')}
                className="cursor-pointer text-[#E4EAF3] underline decoration-[#F2C86A]/45 underline-offset-4 transition-colors hover:text-[#FFE4A0]"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onOpenLegalPage('contact')}
                className="cursor-pointer text-[#E4EAF3] underline decoration-[#E4EAF3]/35 underline-offset-4 transition-colors hover:text-[#FFE4A0]"
              >
                Contact Us
              </button>
            </div>
          </div>

          {/* Right Side — Streamlined Form (No Email, No Address) */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-md border border-[#E4EAF3]/20 bg-[#090D1D] p-7 shadow-[0_24px_75px_rgba(0,0,0,0.72)] sm:p-9">
              <div
                aria-hidden="true"
                className="royal-prism-line absolute inset-x-0 top-0 h-[2px] opacity-90"
              />

              {submittedRecord ? (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#F2C86A]/50 bg-[#F2C86A]/15 text-[#FFE4A0]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>

                  <h3 className="royal-gold-platinum-text mt-5 font-serif text-2xl font-bold sm:text-3xl">
                    Submitted Successfully
                  </h3>

                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#D7E0EE]">
                    Thank you, <strong className="text-[#FFE4A0]">{submittedRecord.ownerName}</strong>.
                    We have received your request for{' '}
                    <strong className="text-[#F7FAFF]">{submittedRecord.businessName}</strong> and
                    will call you shortly.
                  </p>

                  <div className="mx-auto mt-5 inline-flex items-center gap-2 rounded-sm border border-[#60A5FA]/35 bg-[#060915] px-4 py-2 font-mono text-xs text-[#C5D0E2]">
                    <span>Ref:</span>
                    <span className="font-semibold text-[#60A5FA]">
                      {submittedRecord.referenceId.slice(0, 10).toUpperCase()}
                    </span>
                  </div>

                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() => setSubmittedRecord(null)}
                      className="cursor-pointer rounded-sm border border-[#F2C86A] bg-[#F2C86A] px-6 py-2.5 text-sm font-semibold text-[#05060C] transition-opacity duration-200 hover:opacity-90"
                    >
                      Submit Another Business
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="businessName"
                        className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[#E4EAF3]"
                      >
                        <Building2 className="h-3.5 w-3.5 text-[#FFE4A0]" />
                        <span>
                          Shop / Business Name <span className="text-[#FFE4A0]">*</span>
                        </span>
                      </label>
                      <input
                        id="businessName"
                        name="businessName"
                        type="text"
                        required
                        maxLength={INQUIRY_LIMITS.businessName.max}
                        value={values.businessName}
                        onChange={(e) => handleFieldChange('businessName', e.target.value)}
                        placeholder="e.g., Shree Krishna Electronics"
                        aria-invalid={Boolean(errors.businessName)}
                        className="w-full rounded-sm border border-[#E4EAF3]/20 bg-[#060915] px-4 py-3 text-sm text-[#F7FAFF] placeholder-[#6B7890] transition-colors focus:border-[#F2C86A] focus:outline-none"
                      />
                      {errors.businessName && (
                        <p className="mt-1.5 text-xs text-[#FB5878]">{errors.businessName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="ownerName"
                        className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[#E4EAF3]"
                      >
                        <User className="h-3.5 w-3.5 text-[#FFE4A0]" />
                        <span>
                          Owner Name <span className="text-[#FFE4A0]">*</span>
                        </span>
                      </label>
                      <input
                        id="ownerName"
                        name="ownerName"
                        type="text"
                        required
                        maxLength={INQUIRY_LIMITS.ownerName.max}
                        value={values.ownerName}
                        onChange={(e) => handleFieldChange('ownerName', e.target.value)}
                        placeholder="e.g., Rajesh Patel"
                        aria-invalid={Boolean(errors.ownerName)}
                        className="w-full rounded-sm border border-[#E4EAF3]/20 bg-[#060915] px-4 py-3 text-sm text-[#F7FAFF] placeholder-[#6B7890] transition-colors focus:border-[#F2C86A] focus:outline-none"
                      />
                      {errors.ownerName && (
                        <p className="mt-1.5 text-xs text-[#FB5878]">{errors.ownerName}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="mobileNumber"
                      className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[#E4EAF3]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#60A5FA]" />
                      <span>
                        Owner Mobile Number <span className="text-[#FFE4A0]">*</span>
                      </span>
                    </label>
                    <input
                      id="mobileNumber"
                      name="mobileNumber"
                      type="tel"
                      required
                      maxLength={INQUIRY_LIMITS.mobileNumber.max}
                      value={values.mobileNumber}
                      onChange={(e) => handleFieldChange('mobileNumber', e.target.value)}
                      placeholder="e.g., +91 98765 43210"
                      aria-invalid={Boolean(errors.mobileNumber)}
                      className="w-full rounded-sm border border-[#E4EAF3]/20 bg-[#060915] px-4 py-3 text-sm text-[#F7FAFF] placeholder-[#6B7890] transition-colors focus:border-[#60A5FA] focus:outline-none"
                    />
                    {errors.mobileNumber && (
                      <p className="mt-1.5 text-xs text-[#FB5878]">{errors.mobileNumber}</p>
                    )}
                  </div>

                  <fieldset>
                    <legend className="mb-2.5 text-xs font-semibold text-[#E4EAF3]">
                      What Do You Need? <span className="text-[#FFE4A0]">*</span>
                    </legend>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {SERVICE_OPTIONS.map((opt) => {
                        const Icon = opt.icon;
                        const selected = values.serviceType === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => handleFieldChange('serviceType', opt.id)}
                            aria-pressed={selected}
                            className={`flex cursor-pointer items-center gap-2.5 rounded-sm border px-3.5 py-3 text-left transition-colors duration-200 ${
                              selected
                                ? 'border-[#F2C86A] bg-[#F2C86A]/15 text-[#FFE4A0]'
                                : 'border-[#E4EAF3]/18 bg-[#060915] text-[#C5D0E2] hover:border-[#E4EAF3]/40'
                            }`}
                          >
                            <Icon
                              className={`h-4 w-4 shrink-0 ${
                                selected ? 'text-[#FFE4A0]' : 'text-[#60A5FA]'
                              }`}
                            />
                            <span className="truncate text-xs font-semibold">{opt.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div>
                    <label
                      htmlFor="notes"
                      className="mb-2 flex items-center justify-between text-xs font-semibold text-[#E4EAF3]"
                    >
                      <span>Project Note (Optional)</span>
                      <span className="font-mono text-[11px] font-normal text-[#8B97AD]">
                        {values.notes.length}/{INQUIRY_LIMITS.notes.max}
                      </span>
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={2}
                      maxLength={INQUIRY_LIMITS.notes.max}
                      value={values.notes}
                      onChange={(e) => handleFieldChange('notes', e.target.value)}
                      placeholder="Briefly describe your shop or website idea..."
                      className="w-full resize-none rounded-sm border border-[#E4EAF3]/20 bg-[#060915] px-4 py-3 text-sm text-[#F7FAFF] placeholder-[#6B7890] transition-colors focus:border-[#60A5FA] focus:outline-none"
                    />
                    {errors.notes && <p className="mt-1.5 text-xs text-[#FB5878]">{errors.notes}</p>}
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-sm border border-[#FB5878]/50 bg-[#D9234B]/15 px-4 py-3 text-xs text-[#FFD6DF]"
                    >
                      {submitError}
                    </div>
                  )}

                  <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[11px] text-[#8B97AD]">
                      Protected under our{' '}
                      <button
                        type="button"
                        onClick={() => onOpenLegalPage('privacy')}
                        className="cursor-pointer text-[#D7E0EE] underline underline-offset-2 hover:text-[#FFE4A0]"
                      >
                        Privacy Policy
                      </button>
                      .
                    </p>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-sm border border-[#FFE4A0] bg-gradient-to-r from-[#E5B852] via-[#F2C86A] to-[#FFE4A0] px-8 py-3 text-sm font-bold text-[#05060C] shadow-[0_12px_30px_rgba(242,200,106,0.28)] transition-all duration-200 hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit</span>
                          <Send className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
