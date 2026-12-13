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
      `When you submit the business registration form on ${BRAND_NAME}, we collect only the details you voluntarily enter: your Shop or Business Name, Owner Full Name, Owner Mobile Number, Owner Email Address, Shop or Business Address, requested service type, and any optional project notes.`,
      'We may also collect anonymized, aggregated website usage metrics through Firebase Analytics to improve loading speed and usability.',
    ],
  },
  {
    heading: '2. How We Use Your Details',
    body: [
      'Your submitted information is used strictly to contact you regarding your custom website or brand marketing game request, prepare an accurate below-market quote, and deliver your project.',
      'We never sell, rent, or trade your mobile number, email address, or business address to third-party telemarketers or data brokers.',
    ],
  },
  {
    heading: '3. Database Security & Strict Access Control',
    body: [
      'All inquiries are transmitted over HTTPS and stored securely in our cloud Firebase Firestore database.',
      'Customer contact records are strictly isolated: public visitors can never read or list submitted inquiries. Only the verified studio owner can view and manage submitted records.',
    ],
  },
  {
    heading: '4. Data Retention & Deletion Rights',
    body: [
      'We keep your inquiry details only as long as needed to respond to your request or maintain active client support.',
      `You may request a copy, correction, or complete deletion of your submitted business information at any time by emailing ${SUPPORT_EMAIL}.`,
    ],
  },
];

export const TERMS_SECTIONS: PolicySection[] = [
  {
    heading: '1. Scope of Services',
    body: [
      `${BRAND_NAME} designs and builds custom business websites and custom browser-based brand marketing games for shops, local sellers, and enterprises.`,
      'Submitting the inquiry form does not create a paid obligation; it initiates a direct consultation and transparent written estimate.',
    ],
  },
  {
    heading: '2. Pricing & Quotes',
    body: [
      'We aim to keep pricing significantly below standard market rates while maintaining high design quality and reliable performance.',
      'Exact project cost, domain/hosting details, and delivery timelines are agreed upon clearly with the business owner before work starts.',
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
      'Every project includes dedicated review rounds before going live so layout, wording, and contact links match your exact business goals.',
      'Optional ongoing updates or feature additions after launch are available at fair, transparent rates.',
    ],
  },
];

export const REFUND_SECTIONS: PolicySection[] = [
  {
    heading: '1. Free Consultation & No Upfront Risk',
    body: [
      'Submitting your business inquiry and discussing your requirements is completely free. No charges apply until you review and approve the project quote.',
    ],
  },
  {
    heading: '2. Delivery Timelines',
    body: [
      'Standard business websites are typically delivered within 3 to 7 working days after receiving your business details and content. Custom brand marketing games typically take 5 to 12 working days depending on game mechanics.',
    ],
  },
  {
    heading: '3. Cancellations & Refunds',
    body: [
      'If you choose to cancel before design and development work has begun, any advance payment is refunded in full.',
      'Once active development is underway, refunds are handled fairly based on completed milestone work so neither party faces unfair loss. Contact us directly if you have any concern—we prioritize long-term business trust.',
    ],
  },
];

export const COOKIE_SECTIONS: PolicySection[] = [
  {
    heading: '1. Essential Functionality',
    body: [
      'We use minimal browser storage only to keep the interface responsive and ensure smooth navigation while submitting your business details.',
    ],
  },
  {
    heading: '2. Performance Analytics',
    body: [
      'Basic aggregated analytics (via Firebase Analytics) help us understand page performance and device compatibility so the site stays fast on phones and desktops alike.',
      'We do not run intrusive third-party advertising trackers or pop-up ad networks on this website.',
    ],
  },
];

export const HELP_FAQS: FaqItem[] = [
  {
    question: 'How do I get a custom website built for my shop or business?',
    answer:
      'Simply fill out the Business & Owner Details form on this page with your shop name, owner name, mobile number, email, and address, then click Submit Details. Our studio receives your details instantly and contacts you to confirm your design and affordable quote.',
  },
  {
    question: 'Why are your website prices below market rates?',
    answer:
      'We work directly as a focused digital studio without agency middlemen or bloated overhead. That allows us to deliver clean, modern, mobile-ready websites for shops and growing businesses at a fraction of typical market cost.',
  },
  {
    question: 'What is a Brand Marketing Game and how does it help my business?',
    answer:
      'A Brand Marketing Game is a lightweight browser game custom-branded with your shop name, products, or offers. Customers enjoy playing and sharing it with friends, creating organic word-of-mouth marketing and repeat visits to your business.',
  },
  {
    question: 'Will my website work properly on mobile phones and show up on Google?',
    answer:
      'Yes. Every website we launch is built mobile-first, loads fast on 4G/5G networks, and includes clean SEO structure (titles, descriptions, and structured metadata) so customers can easily find your business online.',
  },
  {
    question: 'Do I need any technical knowledge to manage my website?',
    answer:
      'Not at all. We handle the design, technical setup, domain connection, and launch for you, and walk you through everything in simple, plain language.',
  },
  {
    question: 'Is my phone number and business address kept private?',
    answer:
      'Yes. Your submitted form data is stored securely in our protected database and is strictly visible only to the studio owner. It is never displayed publicly or shared with third parties.',
  },
];
