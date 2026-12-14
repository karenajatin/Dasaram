import { BRAND_NAME, SUPPORT_EMAIL } from './studioData';

export type LegalPageId =
  | 'privacy'
  | 'terms'
  | 'help'
  | 'contact'
  | 'refund'
  | 'cookies';

export interface PolicySection {
  heading: string;
  body: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const POLICY_META: Record<
  LegalPageId,
  { title: string; subtitle: string; lastUpdated: string }
> = {
  privacy: {
    title: 'Privacy Policy',
    subtitle: `How ${BRAND_NAME} collects, protects, and uses your business inquiry details.`,
    lastUpdated: 'December 2026',
  },
  terms: {
    title: 'Terms of Service',
    subtitle: `Clear working terms for custom website and marketing game projects with ${BRAND_NAME}.`,
    lastUpdated: 'December 2026',
  },
  help: {
    title: 'Help & Frequently Asked Questions',
    subtitle: 'Answers to common questions from shop owners and businesses getting online.',
    lastUpdated: 'December 2026',
  },
  contact: {
    title: 'Contact Us',
    subtitle: 'Reach our studio directly for custom websites, marketing games, or ongoing support.',
    lastUpdated: 'December 2026',
  },
  refund: {
    title: 'Refund & Delivery Policy',
    subtitle: 'Transparent project milestones, delivery commitments, and cancellation fairness.',
    lastUpdated: 'December 2026',
  },
  cookies: {
    title: 'Cookie & Data Notice',
    subtitle: 'Information on essential browser storage and analytics used on this website.',
    lastUpdated: 'December 2026',
  },
};

export const PRIVACY_SECTIONS: PolicySection[] = [
  {
    heading: '1. Information We Collect',
    body: [
      `When you submit the inquiry form on ${BRAND_NAME}, we collect only the details you enter: your Shop or Business Name, Owner Name, Owner Mobile Number, requested service type, and any optional project note.`,
      'We may also record anonymized website visit statistics (such as device type and traffic source) to improve performance.',
    ],
  },
  {
    heading: '2. How We Use Your Details',
    body: [
      'Your submitted details are used strictly to call or contact you about your custom website or brand marketing game and provide an affordable below-market quote.',
      'We never sell, rent, or share your mobile number or business details with third-party telemarketers or data brokers.',
    ],
  },
  {
    heading: '3. Database Security & Strict Access Control',
    body: [
      'All submissions are transmitted over HTTPS and stored securely in our protected cloud database.',
      'Public visitors can never read or list submitted inquiries. Only the verified studio owner can access submitted records.',
    ],
  },
  {
    heading: '4. Data Retention & Deletion Rights',
    body: [
      'We keep your inquiry details only as long as needed to respond to your request or support your project.',
      `You may request correction or deletion of your information at any time by emailing ${SUPPORT_EMAIL}.`,
    ],
  },
];

export const TERMS_SECTIONS: PolicySection[] = [
  {
    heading: '1. Scope of Services',
    body: [
      `${BRAND_NAME} designs and builds custom business websites and custom browser-based brand marketing games for shops, local sellers, and enterprises.`,
      'Submitting the inquiry form is completely free and creates no paid obligation until you approve a written quote.',
    ],
  },
  {
    heading: '2. Pricing & Quotes',
    body: [
      'We keep pricing far below typical market rates while maintaining high design quality and reliable performance.',
      'Exact project cost, domain/hosting details, and delivery timelines are agreed upon clearly before work begins.',
    ],
  },
  {
    heading: '3. Client Content & Ownership',
    body: [
      'Business owners are responsible for ensuring that product photos, logos, pricing, and text provided for their website are accurate and lawfully theirs to use.',
      'Once final payment is completed, the delivered website files and custom brand assets built specifically for your business belong to your business.',
    ],
  },
  {
    heading: '4. Revisions & Support',
    body: [
      'Every project includes review rounds before launch so layout, wording, and contact links match your business goals.',
      'Optional ongoing updates after launch are available at fair, transparent rates.',
    ],
  },
];

export const REFUND_SECTIONS: PolicySection[] = [
  {
    heading: '1. Free Consultation & No Upfront Risk',
    body: [
      'Submitting your business inquiry and discussing your requirements is completely free. No charges apply until you approve the project quote.',
    ],
  },
  {
    heading: '2. Delivery Timelines',
    body: [
      'Standard business websites are typically delivered within 3 to 7 working days after receiving your business content. Custom brand marketing games typically take 5 to 12 working days.',
    ],
  },
  {
    heading: '3. Cancellations & Refunds',
    body: [
      'If you cancel before development work begins, any advance payment is refunded in full.',
      'Once active development is underway, refunds are handled fairly based on completed milestone work.',
    ],
  },
];

export const COOKIE_SECTIONS: PolicySection[] = [
  {
    heading: '1. Essential Functionality',
    body: [
      'We use minimal browser storage only to keep the interface responsive and avoid counting repeated page refreshes within the same visit.',
    ],
  },
  {
    heading: '2. Performance Analytics',
    body: [
      'Basic anonymized analytics help us measure total visits and device compatibility without intrusive ad trackers.',
    ],
  },
];

export const HELP_FAQS: FaqItem[] = [
  {
    question: 'How do I get a custom website built for my shop or business?',
    answer:
      'Enter your Shop/Business Name, Owner Name, and Mobile Number in the form on this page and click Submit. We receive your request immediately and call you back with an affordable custom quote.',
  },
  {
    question: 'Why are your website prices below market rates?',
    answer:
      'We work directly as a focused studio without agency middlemen, allowing shops and growing businesses to get modern, mobile-ready websites at a fraction of standard market cost.',
  },
  {
    question: 'What is a Brand Marketing Game and how does it help my business?',
    answer:
      'A Brand Marketing Game is a lightweight browser game custom-branded with your shop name, products, or offers. Customers enjoy playing and sharing it, creating automatic word-of-mouth marketing.',
  },
  {
    question: 'Will my website work properly on mobile phones and show up on Google?',
    answer:
      'Yes. Every website we launch is mobile-first, fast loading, and built with clean SEO structure so customers can easily find your business online.',
  },
  {
    question: 'Is my mobile number kept private?',
    answer:
      'Yes. Your submitted details are stored securely in our private database accessible only to the studio owner and are never shared publicly or sold.',
  },
];
