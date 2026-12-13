import { type FormEvent, useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import {
  Building2,
  CheckCircle2,
  Gamepad2,
  Globe,
  HelpCircle,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  User,
} from 'lucide-react';
import {
  db,
  handleFirestoreError,
  INQUIRY_LIMITS,
  OperationType,
  type InquiryServiceType,
} from '../firebase';
import type { LegalPageId } from '../data/sitePolicies';

interface BusinessInquiryFormProps {
  onOpenLegalPage: (page: LegalPageId) => void;
}

interface FormValues {
  businessName: string;
  ownerName: string;
  mobileNumber: string;
  email: string;
  address: string;
  serviceType: InquiryServiceType;
  notes: string;
}

type FieldErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  businessName: '',
  ownerName: '',
  mobileNumber: '',
  email: '',
  address: '',
  serviceType: 'website',
  notes: '',
};

const SERVICE_OPTIONS: {
  id: InquiryServiceType;
  label: string;
  hint: string;
  icon: typeof Globe;
}[] = [
  {
    id: 'website',
    label: 'Custom Website',
    hint: 'Shop or business site',
    icon: Globe,
  },
  {
    id: 'marketing_game',
    label: 'Marketing Game',
    hint: 'Interactive brand game',
    icon: Gamepad2,
  },
  {
    id: 'both',
    label: 'Website + Game',
    hint: 'Complete growth package',
    icon: Sparkles,
  },
];

function validateValues(values: FormValues): FieldErrors {
  const errors: FieldErrors = {};

  const businessName = values.businessName.trim();
  if (businessName.length < INQUIRY_LIMITS.businessName.min) {
    errors.businessName = 'Please enter your shop or business name (at least 2 characters).';
  } else if (businessName.length > INQUIRY_LIMITS.businessName.max) {
    errors.businessName = `Maximum ${INQUIRY_LIMITS.businessName.max} characters allowed.`;
  }

  const ownerName = values.ownerName.trim();
  if (ownerName.length < INQUIRY_LIMITS.ownerName.min) {
    errors.ownerName = 'Please enter the owner full name (at least 2 characters).';
  } else if (ownerName.length > INQUIRY_LIMITS.ownerName.max) {
    errors.ownerName = `Maximum ${INQUIRY_LIMITS.ownerName.max} characters allowed.`;
  }

  const mobileNumber = values.mobileNumber.trim();
  if (
    mobileNumber.length < INQUIRY_LIMITS.mobileNumber.min ||
    mobileNumber.length > INQUIRY_LIMITS.mobileNumber.max ||
    !INQUIRY_LIMITS.mobileNumber.pattern.test(mobileNumber)
  ) {
    errors.mobileNumber = 'Enter a valid mobile number (7–20 digits, +, spaces, or dashes).';
  }

  const email = values.email.trim();
  if (
    email.length < INQUIRY_LIMITS.email.min ||
    email.length > INQUIRY_LIMITS.email.max ||
    !INQUIRY_LIMITS.email.pattern.test(email)
  ) {
    errors.email = 'Please enter a valid email address.';
  }

  const address = values.address.trim();
  if (address.length < INQUIRY_LIMITS.address.min) {
    errors.address = 'Please enter your shop or business address (at least 5 characters).';
  } else if (address.length > INQUIRY_LIMITS.address.max) {
    errors.address = `Maximum ${INQUIRY_LIMITS.address.max} characters allowed.`;
  }

  if (values.notes.trim().length > INQUIRY_LIMITS.notes.max) {
    errors.notes = `Additional details must be under ${INQUIRY_LIMITS.notes.max} characters.`;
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
      email: values.email.trim().toLowerCase().slice(0, INQUIRY_LIMITS.email.max),
      address: values.address.trim().slice(0, INQUIRY_LIMITS.address.max),
      serviceType: values.serviceType,
      notes: values.notes.trim().slice(0, INQUIRY_LIMITS.notes.max),
      status: 'new' as const,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    try {
      const docRef = await addDoc(collection(db, 'inquiries'), payload);
      setSubmittedRecord({
        referenceId: docRef.id,
        businessName: payload.businessName,
        ownerName: payload.ownerName,
      });
      setValues(INITIAL_VALUES);
      setErrors({});
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.CREATE, 'inquiries');
      } catch (wrappedError) {
        const msg = wrappedError instanceof Error ? wrappedError.message : '';
        if (msg.includes('Quota exceeded')) {
          setSubmitError(
            'Our daily submission limit has been reached temporarily. Please email us directly via Contact Us.',
          );
        } else {
          setSubmitError(
            'We could not submit your inquiry right now. Please check your details and try again.',
          );
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="inquiry-form"
      aria-labelledby="inquiry-heading"
      className="relative scroll-mt-24 border-t border-[#E4EAF3]/12 py-12 lg:py-16"
    >
      <div className="mx-auto max-w-[1340px] px-6 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Side — Clear Value & Direct Support */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs tracking-[0.18em] text-[#60A5FA] uppercase">
              Business Registration
            </p>
            <h2
              id="inquiry-heading"
              className="royal-gold-platinum-text mt-3 font-serif text-3xl leading-[1.12] font-bold tracking-[-0.015em] sm:text-4xl"
            >
              Get Your Custom Business Website
            </h2>
            <div aria-hidden="true" className="royal-prism-line mt-4 h-[2px] w-24 opacity-90" />

            <p className="mt-4 text-sm leading-relaxed text-[#D7E0EE] sm:text-base">
              Share your shop or business details in the form. As soon as you submit, your request
              goes straight into our live studio database and our team contacts you with a tailored,
              below-market quote.
            </p>

            {/* Three Structured Assurances */}
            <div className="mt-7 space-y-4">
              <div className="rounded-md border border-[#E4EAF3]/14 bg-[#090D1D] p-4 shadow-[0_14px_40px_rgba(0,0,0,0.5)]">
                <h3 className="font-serif text-base font-bold text-[#FFE4A0]">
                  Built Far Below Market Price
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#C5D0E2] sm:text-sm">
                  Direct studio craftsmanship without inflated agency fees—designed for local shops,
                  sellers, and growing enterprises.
                </p>
              </div>

              <div className="rounded-md border border-[#E4EAF3]/14 bg-[#090D1D] p-4 shadow-[0_14px_40px_rgba(0,0,0,0.5)]">
                <h3 className="font-serif text-base font-bold text-[#F7FAFF]">
                  Websites &amp; Brand Marketing Games
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#C5D0E2] sm:text-sm">
                  Turn visitors into buyers with a crisp online presence or an engaging custom game
                  that promotes your brand automatically.
                </p>
              </div>

              <div className="rounded-md border border-[#E4EAF3]/14 bg-[#090D1D] p-4 shadow-[0_14px_40px_rgba(0,0,0,0.5)]">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#60A5FA]" />
                  <div>
                    <h3 className="font-serif text-base font-bold text-[#F7FAFF]">
                      100% Private &amp; Secure Submission
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#C5D0E2] sm:text-sm">
                      Your phone number, email, and business address are strictly confidential and
                      accessible only to our studio owner.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Policy & Help Links */}
            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-medium text-[#A9B5C9]">
              <button
                type="button"
                onClick={() => onOpenLegalPage('help')}
                className="inline-flex cursor-pointer items-center gap-1.5 text-[#E4EAF3] underline decoration-[#60A5FA]/50 underline-offset-4 transition-colors hover:text-[#FFE4A0]"
              >
                <HelpCircle className="h-3.5 w-3.5 text-[#60A5FA]" />
                <span>Need Help? Read FAQ</span>
              </button>
              <span aria-hidden="true" className="text-[#E4EAF3]/25">
                •
              </span>
              <button
                type="button"
                onClick={() => onOpenLegalPage('privacy')}
                className="cursor-pointer text-[#E4EAF3] underline decoration-[#F2C86A]/45 underline-offset-4 transition-colors hover:text-[#FFE4A0]"
              >
                Privacy Policy
              </button>
              <span aria-hidden="true" className="text-[#E4EAF3]/25">
                •
              </span>
              <button
                type="button"
                onClick={() => onOpenLegalPage('contact')}
                className="cursor-pointer text-[#E4EAF3] underline decoration-[#E4EAF3]/35 underline-offset-4 transition-colors hover:text-[#FFE4A0]"
              >
                Contact Us
              </button>
            </div>
          </div>

          {/* Right Side — Complete Business Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-md border border-[#E4EAF3]/20 bg-[#090D1D] p-6 shadow-[0_24px_75px_rgba(0,0,0,0.72)] sm:p-8">
              <div
                aria-hidden="true"
                className="royal-prism-line absolute inset-x-0 top-0 h-[2px] opacity-90"
              />

              {submittedRecord ? (
                <div className="py-6 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#F2C86A]/50 bg-[#F2C86A]/15 text-[#FFE4A0]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>

                  <h3 className="royal-gold-platinum-text mt-5 font-serif text-2xl font-bold sm:text-3xl">
                    Details Submitted Successfully
                  </h3>

                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#D7E0EE]">
                    Thank you, <strong className="text-[#FFE4A0]">{submittedRecord.ownerName}</strong>.
                    Your inquiry for{' '}
                    <strong className="text-[#F7FAFF]">{submittedRecord.businessName}</strong> has
                    been recorded in our database. Our studio team will contact you shortly.
                  </p>

                  <div className="mx-auto mt-5 inline-flex items-center gap-2 rounded-sm border border-[#60A5FA]/35 bg-[#060915] px-4 py-2 font-mono text-xs text-[#C5D0E2]">
                    <span>Reference ID:</span>
                    <span className="font-semibold text-[#60A5FA]">
                      {submittedRecord.referenceId.slice(0, 12).toUpperCase()}
                    </span>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSubmittedRecord(null)}
                      className="cursor-pointer rounded-sm border border-[#F2C86A] bg-[#F2C86A] px-5 py-2.5 text-sm font-semibold text-[#05060C] transition-opacity duration-200 hover:opacity-90"
                    >
                      Submit Another Business
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenLegalPage('contact')}
                      className="cursor-pointer rounded-sm border border-[#E4EAF3]/25 bg-[#0D1329] px-5 py-2.5 text-sm font-semibold text-[#F1F5FA] transition-colors duration-200 hover:border-[#FFE4A0] hover:text-[#FFE4A0]"
                    >
                      Direct Contact Details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[#F7FAFF] sm:text-2xl">
                      Business &amp; Owner Details
                    </h3>
                    <p className="mt-1 text-xs text-[#A9B5C9]">
                      Fill out all required fields marked with <span className="text-[#FFE4A0]">*</span>{' '}
                      and click Submit.
                    </p>
                  </div>

                  {/* Row 1: Shop/Business Name & Owner Name */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="businessName"
                        className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#E4EAF3]"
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
                        className="w-full rounded-sm border border-[#E4EAF3]/20 bg-[#060915] px-3.5 py-2.5 text-sm text-[#F7FAFF] placeholder-[#6B7890] transition-colors focus:border-[#F2C86A] focus:outline-none"
                      />
                      {errors.businessName && (
                        <p className="mt-1 text-xs text-[#FB5878]">{errors.businessName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="ownerName"
                        className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#E4EAF3]"
                      >
                        <User className="h-3.5 w-3.5 text-[#FFE4A0]" />
                        <span>
                          Owner Full Name <span className="text-[#FFE4A0]">*</span>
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
                        className="w-full rounded-sm border border-[#E4EAF3]/20 bg-[#060915] px-3.5 py-2.5 text-sm text-[#F7FAFF] placeholder-[#6B7890] transition-colors focus:border-[#F2C86A] focus:outline-none"
                      />
                      {errors.ownerName && (
                        <p className="mt-1 text-xs text-[#FB5878]">{errors.ownerName}</p>
                      )}
                    </div>
                  </div>

                  {/* Row 2: Owner Mobile Number & Owner Email */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="mobileNumber"
                        className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#E4EAF3]"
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
                        className="w-full rounded-sm border border-[#E4EAF3]/20 bg-[#060915] px-3.5 py-2.5 text-sm text-[#F7FAFF] placeholder-[#6B7890] transition-colors focus:border-[#60A5FA] focus:outline-none"
                      />
                      {errors.mobileNumber && (
                        <p className="mt-1 text-xs text-[#FB5878]">{errors.mobileNumber}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#E4EAF3]"
                      >
                        <Mail className="h-3.5 w-3.5 text-[#60A5FA]" />
                        <span>
                          Owner Email Address <span className="text-[#FFE4A0]">*</span>
                        </span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        maxLength={INQUIRY_LIMITS.email.max}
                        value={values.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        placeholder="e.g., owner@yourshop.com"
                        aria-invalid={Boolean(errors.email)}
                        className="w-full rounded-sm border border-[#E4EAF3]/20 bg-[#060915] px-3.5 py-2.5 text-sm text-[#F7FAFF] placeholder-[#6B7890] transition-colors focus:border-[#60A5FA] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-[#FB5878]">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  {/* Row 3: Shop / Business Address */}
                  <div>
                    <label
                      htmlFor="address"
                      className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#E4EAF3]"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#FFE4A0]" />
                      <span>
                        Shop / Business Full Address <span className="text-[#FFE4A0]">*</span>
                      </span>
                    </label>
                    <textarea
                      id="address"
                      name="address"
                      rows={2}
                      required
                      maxLength={INQUIRY_LIMITS.address.max}
                      value={values.address}
                      onChange={(e) => handleFieldChange('address', e.target.value)}
                      placeholder="Shop number, street/market name, city, state, and PIN code"
                      aria-invalid={Boolean(errors.address)}
                      className="w-full resize-none rounded-sm border border-[#E4EAF3]/20 bg-[#060915] px-3.5 py-2.5 text-sm text-[#F7FAFF] placeholder-[#6B7890] transition-colors focus:border-[#F2C86A] focus:outline-none"
                    />
                    {errors.address && (
                      <p className="mt-1 text-xs text-[#FB5878]">{errors.address}</p>
                    )}
                  </div>

                  {/* Row 4: Service Selection */}
                  <fieldset>
                    <legend className="mb-2 text-xs font-semibold text-[#E4EAF3]">
                      What Do You Want Built? <span className="text-[#FFE4A0]">*</span>
                    </legend>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {SERVICE_OPTIONS.map((opt) => {
                        const Icon = opt.icon;
                        const selected = values.serviceType === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => handleFieldChange('serviceType', opt.id)}
                            aria-pressed={selected}
                            className={`flex cursor-pointer items-center gap-2.5 rounded-sm border px-3 py-2.5 text-left transition-colors duration-200 ${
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
                            <div className="min-w-0">
                              <div className="truncate text-xs font-semibold">{opt.label}</div>
                              <div className="truncate text-[11px] text-[#8B97AD]">{opt.hint}</div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Row 5: Optional Project Notes */}
                  <div>
                    <label
                      htmlFor="notes"
                      className="mb-1.5 flex items-center justify-between text-xs font-semibold text-[#E4EAF3]"
                    >
                      <span>Project Requirements (Optional)</span>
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
                      placeholder="Tell us about your products, services, or any special features you need..."
                      className="w-full resize-none rounded-sm border border-[#E4EAF3]/20 bg-[#060915] px-3.5 py-2.5 text-sm text-[#F7FAFF] placeholder-[#6B7890] transition-colors focus:border-[#60A5FA] focus:outline-none"
                    />
                    {errors.notes && <p className="mt-1 text-xs text-[#FB5878]">{errors.notes}</p>}
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-sm border border-[#FB5878]/50 bg-[#D9234B]/15 px-4 py-3 text-xs text-[#FFD6DF]"
                    >
                      {submitError}
                    </div>
                  )}

                  {/* Submit Button + Privacy Note */}
                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[11px] leading-relaxed text-[#8B97AD]">
                      By submitting, you agree to our{' '}
                      <button
                        type="button"
                        onClick={() => onOpenLegalPage('privacy')}
                        className="cursor-pointer text-[#D7E0EE] underline underline-offset-2 hover:text-[#FFE4A0]"
                      >
                        Privacy Policy
                      </button>{' '}
                      and{' '}
                      <button
                        type="button"
                        onClick={() => onOpenLegalPage('terms')}
                        className="cursor-pointer text-[#D7E0EE] underline underline-offset-2 hover:text-[#FFE4A0]"
                      >
                        Terms of Service
                      </button>
                      .
                    </p>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-sm border border-[#FFE4A0] bg-gradient-to-r from-[#E5B852] via-[#F2C86A] to-[#FFE4A0] px-7 py-3 text-sm font-bold text-[#05060C] shadow-[0_12px_30px_rgba(242,200,106,0.28)] transition-all duration-200 hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Details</span>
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
