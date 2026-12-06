import { CollectionCategory } from '../data/dasaramData';

export type Language = 'en' | 'gu' | 'hi';

export interface LanguageOption {
  code: Language;
  nativeLabel: string;
  shortLabel: string;
  englishName: string;
  fontClass: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  {
    code: 'en',
    nativeLabel: 'English',
    shortLabel: 'EN',
    englishName: 'English',
    fontClass: 'font-sans',
  },
  {
    code: 'gu',
    nativeLabel: 'ગુજરાતી',
    shortLabel: 'ગુજ',
    englishName: 'Gujarati',
    fontClass: '[font-family:"Rasa","Noto_Serif_Gujarati",serif]',
  },
  {
    code: 'hi',
    nativeLabel: 'हिन्दी',
    shortLabel: 'हिन्दी',
    englishName: 'Hindi',
    fontClass: '[font-family:"Rozha_One","Tiro_Devanagari_Hindi",serif]',
  },
];

export interface LocalizedPieceCopy {
  name: string;
  tagline: string;
}

export interface SiteTranslations {
  brandName: string;
  nav: {
    collections: string;
    atelier: string;
    membership: string;
    contact: string;
    requestAccess: string;
    languageLabel: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    kicker: string;
    headline: string;
    description: string;
    enterHouse: string;
    requestAccess: string;
  };
  collections: {
    kicker: string;
    heading: string;
    categories: Record<CollectionCategory, string>;
    uploadButton: string;
    closeUploader: string;
    uploaderTitle: string;
    uploaderSubtitle: string;
    clearUploaded: string;
    dropTitle: string;
    dropSubtitle: string;
    selectFromDevice: string;
    photosQueued: string;
    removeAll: string;
    addDirectly: string;
    analyzeAndAdd: string;
    analyzingPrefix: string;
    inspectDossier: string;
  };
  drawer: {
    closeLabel: string;
    textile: string;
    provenance: string;
    craftsmanship: string;
    editionRun: string;
    requestFitting: string;
    fittingInquiryPrefix: string;
  };
  atelier: {
    kicker: string;
    heading: string;
    p1: string;
    p2: string;
    metrics: Array<{ value: string; label: string }>;
    vaultTitle: string;
    vaultEdition: string;
    vaultLeftNote: string;
    vaultRightNote: string;
    vaultAlt: string;
  };
  membership: {
    kicker: string;
    heading: string;
    subtitle: string;
    tiers: Array<{
      id: 'member' | 'inner-circle';
      name: string;
      annualDues: string;
      allocation: string;
      summary: string;
      privileges: string[];
      selectLabel: string;
      selectedLabel: string;
    }>;
    formKicker: string;
    formHeading: string;
    formDescription: string;
    directInquiries: string;
    privateLine: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    mobileLabel: string;
    mobilePlaceholder: string;
    preferredSalonLabel: string;
    salons: Array<{ value: string; label: string }>;
    noteLabel: string;
    notePlaceholder: string;
    confidentialNote: string;
    submitButton: string;
    teamContactNote: string;
    validationError: string;
    successRefPrefix: string;
    successHeading: string;
    successBody: (name: string, city: string, mobile: string, email: string) => string;
    submitAnother: string;
    pressHeading: string;
    quotes: Array<{
      id: string;
      quote: string;
      author: string;
      role: string;
      organization: string;
    }>;
  };
  contact: {
    kicker: string;
    heading: string;
    salons: Array<{ city: string; address: string; hours: string }>;
    dispatchKicker: string;
    dispatchHeading: string;
    dispatchBody: string;
    dispatchSuccess: string;
    dispatchPlaceholder: string;
    subscribeButton: string;
    dispatchError: string;
    footerTagline: string;
    conciergeLink: string;
    exportHtml: string;
    disclaimerTitle: string;
    disclaimerBody: string;
  };
  quickContact: {
    dockAriaLabel: string;
    whatsapp: string;
    call: string;
    email: string;
    whatsappPrefill: string;
    emailSubject: string;
    emailBody: string;
    socialKicker: string;
    socialHeading: string;
  };
  pieceTranslations: Record<string, LocalizedPieceCopy>;
}

export const TRANSLATIONS: Record<Language, SiteTranslations> = {
  en: {
    brandName: 'Dasaram',
    nav: {
      collections: 'Collections',
      atelier: 'Atelier',
      membership: 'Membership',
      contact: 'Contact',
      requestAccess: 'Request Access',
      languageLabel: 'Language',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      kicker: 'Milan · Kyoto · New York — Private Couture House',
      headline: 'Quiet Architecture in Obsidian and Gold.',
      description:
        'Dasaram crafts numbered architectural garments for patrons who measure authority in silence, textile weight, and permanence. Admission to the house is by private review.',
      enterHouse: 'Enter the House',
      requestAccess: 'Request Private Access',
    },
    collections: {
      kicker: 'Edition IV · Archive',
      heading: 'Numbered Pieces of Quiet Permanence',
      categories: {
        All: 'All',
        Outerwear: 'Outerwear',
        Tailoring: 'Tailoring',
        Evening: 'Evening',
        Objects: 'Objects',
      },
      uploadButton: 'Upload Outfit Photos',
      closeUploader: 'Close Uploader',
      uploaderTitle: 'Curate & Rank Outfit Photos',
      uploaderSubtitle:
        'Select up to 22+ outfit photos at once (JPG, PNG, WebP). Each photo is analyzed, ranked best-first, named professionally, and priced in ₹ INR without cropping or distortion.',
      clearUploaded: 'Clear Uploaded',
      dropTitle: 'Drop Outfit Photos Here or Click to Choose Multiple Files',
      dropSubtitle: 'Supports selecting all 22 photos together · Original aspect ratio preserved',
      selectFromDevice: 'Select Photos from Device',
      photosQueued: 'outfit photo(s) queued',
      removeAll: 'Remove All',
      addDirectly: 'Add Directly Without AI',
      analyzeAndAdd: 'Analyze, Rank & Add to Collection',
      analyzingPrefix: 'Analyzing & Ranking',
      inspectDossier: 'Inspect Dossier',
    },
    drawer: {
      closeLabel: 'Close piece dossier',
      textile: 'Textile',
      provenance: 'Provenance',
      craftsmanship: 'Craftsmanship',
      editionRun: 'Edition Run',
      requestFitting: 'Request Private Fitting',
      fittingInquiryPrefix: 'Private fitting inquiry for',
    },
    atelier: {
      kicker: 'The Atelier · Philosophy',
      heading: 'Restraint Is the Highest Form of Craft.',
      p1: 'Founded as a private counter-statement to seasonal excess, Dasaram operates outside the commercial retail calendar. Every silhouette begins on heavy drafting linen, calibrated by proportion rather than ornament.',
      p2: 'We reserve entire looms in Biella and Kyoto for single-edition runs of double-faced cashmere, high-twist merino crepe, and four-ply mulberry silk. Each garment is cut by one master tailor from collar stand to hem and carries no exterior branding — only a numbered interior provenance plate struck in brushed champagne brass.',
      metrics: [
        { value: '42 Hours', label: 'Average hand-finishing per tailored overcoat' },
        { value: '18 Pieces', label: 'Strict global ceiling per numbered edition' },
        { value: '3 Salons', label: 'Private fitting vaults in Milan, Kyoto, and New York' },
      ],
      vaultTitle: 'Imperial Couture Vault · Private Salon',
      vaultEdition: 'Edition IV',
      vaultLeftNote: 'Hand-sculpted champagne gold bullion',
      vaultRightNote: 'Imperial obsidian velvet & cashmere',
      vaultAlt:
        'Dasaram royal obsidian velvet and gold-embroidered couture overcoat displayed inside a dark marble palace atelier',
    },
    membership: {
      kicker: 'Private Admission',
      heading: 'Membership & Inner Circle Access',
      subtitle:
        'Dasaram admits a strictly capped roster of patrons each year to preserve atelier capacity and single-mill textile allocation.',
      tiers: [
        {
          id: 'member',
          name: 'House Member',
          annualDues: '$4,500 / year',
          allocation: 'Limited to 240 Patrons',
          summary:
            'Private access to numbered seasonal editions, direct salon appointments in Milan, Kyoto, and New York, and priority garment alteration.',
          privileges: [
            'Private digital dossier access 72 hours ahead of seasonal release',
            'Guaranteed allocation window across all numbered editions',
            'Complimentary hand-tailored adjustments at any Dasaram salon',
            'Annual archival fabric swatch portfolio dispatched in obsidian linen',
            'Private viewing invitations for intimate seasonal trunk presentations',
          ],
          selectLabel: 'Select House Member',
          selectedLabel: 'Selected — Apply for House Member',
        },
        {
          id: 'inner-circle',
          name: 'Inner Circle',
          annualDues: '$14,000 / year',
          allocation: 'Limited to 45 Patrons',
          summary:
            'Unrestricted bespoke commission privileges, personal master-cutter archival pattern storage, and direct mill fabric reservations.',
          privileges: [
            'Dedicated master pattern preserved permanently in the Milan vault',
            'Private in-residence fittings arranged globally by salon courier',
            'One-of-one bespoke garment commissions with reserved Biella and Kyoto looms',
            'Direct quarterly consultations with the Dasaram Creative Director',
            'Lifetime complimentary restoration, pressing, and archival storage care',
          ],
          selectLabel: 'Select Inner Circle',
          selectedLabel: 'Selected — Apply for Inner Circle',
        },
      ],
      formKicker: 'Application Dossier',
      formHeading: 'Request Private Admission & Fitting',
      formDescription:
        'Every request is reviewed personally by our Salon Membership Committee. Approved patrons receive a private fitting invitation discreetly.',
      directInquiries: 'Demo inquiries · demo@dasaram.example',
      privateLine: 'Demo line · +91 00000 00000',
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'e.g. Julian Vance',
      emailLabel: 'Private Email',
      emailPlaceholder: 'name@domain.com',
      mobileLabel: 'Mobile Number',
      mobilePlaceholder: '+91 98765 43210',
      preferredSalonLabel: 'Preferred Salon',
      salons: [
        { value: 'Milan', label: 'Milan · Via Borgospesso' },
        { value: 'Kyoto', label: 'Kyoto · Higashiyama Private House' },
        { value: 'New York', label: 'New York · Upper East Side Vault' },
      ],
      noteLabel: 'Sponsor Reference or Fitting Notes (Optional)',
      notePlaceholder:
        'Mention an existing patron, specific edition piece, or preferred fitting window.',
      confidentialNote: 'All submissions remain strictly confidential.',
      submitButton: 'Submit Request',
      teamContactNote: 'Our team will contact you as soon as possible.',
      validationError:
        'Please provide your full name, mobile number, and a valid email address.',
      successRefPrefix: 'Dossier Logged · Reference',
      successHeading: 'Your Request Has Been Received',
      successBody: (name, city, mobile, email) =>
        `Thank you, ${name}. Our ${city} salon liaison has recorded your private admission & fitting request and will contact you on ${mobile} or ${email}. Our team will contact you as soon as possible.`,
      submitAnother: 'Submit Another Inquiry',
      pressHeading: 'Press & Private Patrons',
      quotes: [
        {
          id: 'quote-1',
          quote:
            'Dasaram understands that true authority requires no ornament. Their double-faced cashmere coat replaced four pieces in my travel wardrobe after a single fitting in Milan.',
          author: 'Henrik Lindholm',
          role: 'Managing Partner',
          organization: 'Nordic Architectural Trust, Zurich',
        },
        {
          id: 'quote-2',
          quote:
            'Rarely does a modern house show this level of restraint. Every lapel roll, seam allowance, and brass clasp feels calibrated to last thirty winters rather than one season.',
          author: 'Claire Montfort',
          role: 'Senior Menswear & Couture Critic',
          organization: 'Revue Atelier, Paris',
        },
        {
          id: 'quote-3',
          quote:
            'From the private Kyoto textile consultation to the final unmarked garment trunk arriving in Tokyo, the discretion and precision of Dasaram are unmatched.',
          author: 'Kenji Takahashi',
          role: 'Principal Collector',
          organization: 'Kuroda Contemporary Foundation, Tokyo',
        },
      ],
    },
    contact: {
      kicker: 'Private Salons',
      heading: 'By Appointment Only',
      salons: [
        {
          city: 'Milan',
          address: 'Via Borgospesso 14, Courtyard II',
          hours: 'Tuesday – Saturday · Private Appointment',
        },
        {
          city: 'Kyoto',
          address: 'Higashiyama-ku Textile House',
          hours: 'Wednesday – Saturday · Private Appointment',
        },
        {
          city: 'New York',
          address: 'East 74th Street, Penthouse Vault',
          hours: 'Tuesday – Saturday · Private Appointment',
        },
      ],
      dispatchKicker: 'Private Dispatch',
      dispatchHeading: 'Seasonal Archival Notes',
      dispatchBody:
        'Four dispatches per year announcing new numbered editions, mill provenance essays, and private salon dates.',
      dispatchSuccess:
        'Your address has been added to the Dasaram private dispatch ledger.',
      dispatchPlaceholder: 'Private email address',
      subscribeButton: 'Subscribe',
      dispatchError: 'Enter a valid email address for the private dispatch.',
      footerTagline: 'Private couture architecture · Edition IV · Dasaram House.',
      conciergeLink: 'Instagram · Concierge',
      exportHtml: 'Export Static HTML',
      disclaimerTitle: 'Portfolio Showcase Notice',
      disclaimerBody:
        'This website does not sell any products or services. We have created this website solely to showcase our website design and development skills. Please do not submit any private or sensitive personal information.',
    },
    quickContact: {
      dockAriaLabel: 'Quick contact actions',
      whatsapp: 'WhatsApp',
      call: 'Call',
      email: 'Email',
      whatsappPrefill: 'Hello Dasaram, I would like to connect regarding your showcase.',
      emailSubject: 'Inquiry — Dasaram Showcase',
      emailBody: 'Hello Dasaram team,\n\nI visited your showcase website and wanted to reach out.',
      socialKicker: 'Connect & Follow',
      socialHeading: 'Official Social Channels',
    },
    pieceTranslations: {},
  },

  gu: {
    brandName: 'દશારામ',
    nav: {
      collections: 'સંગ્રહ',
      atelier: 'શાહી અટેલિયર',
      membership: 'સભ્યપદ',
      contact: 'સંપર્ક',
      requestAccess: 'પ્રવેશ વિનંતી',
      languageLabel: 'ભાષા',
      openMenu: 'મેનૂ ખોલો',
      closeMenu: 'મેનૂ બંધ કરો',
    },
    hero: {
      kicker: 'મિલાન · ક્યોટો · ન્યૂયોર્ક — શાહી ખાનગી કુચર હાઉસ',
      headline: 'ઓબ્સિડિયન અને સુવર્ણમાં રાજસી શિલ્પકલા.',
      description:
        'દશારામ એવા વિશિષ્ટ આશ્રયદાતાઓ માટે મર્યાદિત સંખ્યાના શાહી વસ્ત્રોનું સર્જન કરે છે, જેઓ ગૌરવને મૌન, ઉચ્ચ કાપડ અને શાશ્વત ગુણવત્તામાં માપે છે.',
      enterHouse: 'શાહી સંગ્રહ નિહાળો',
      requestAccess: 'ખાનગી પ્રવેશ વિનંતી',
    },
    collections: {
      kicker: 'આવૃત્તિ IV · શાહી સંગ્રહ',
      heading: 'શાશ્વત ગૌરવ ધરાવતા વિશિષ્ટ પરિધાન',
      categories: {
        All: 'સર્વ',
        Outerwear: 'ઓવરકોટ અને જેકેટ',
        Tailoring: 'શાહી ટેલરિંગ',
        Evening: 'રાજસી સાંજ',
        Objects: 'વિશિષ્ટ વસ્તુઓ',
      },
      uploadButton: 'આઉટફિટ ફોટો અપલોડ કરો',
      closeUploader: 'અપલોડર બંધ કરો',
      uploaderTitle: 'આઉટફિટ ફોટોઝ ક્યુરેટ અને રેન્ક કરો',
      uploaderSubtitle:
        'એકસાથે ૨૨થી વધુ આઉટફિટ ફોટોઝ પસંદ કરો (JPG, PNG, WebP). દરેક ફોટોનું વિશ્લેષણ કરીને શ્રેષ્ઠ ક્રમ અને ₹ INR કિંમત સાથે સંગ્રહમાં ઉમેરવામાં આવશે.',
      clearUploaded: 'અપલોડ કરેલા દૂર કરો',
      dropTitle: 'આઉટફિટ ફોટોઝ અહીં મૂકો અથવા ફાઇલો પસંદ કરો',
      dropSubtitle: 'એકસાથે ૨૨ ફોટોઝ પસંદ કરી શકાય છે · મૂળ આકાર જળવાઈ રહે છે',
      selectFromDevice: 'ડિવાઇસમાંથી ફોટોઝ પસંદ કરો',
      photosQueued: 'ફોટો પસંદ થયેલ છે',
      removeAll: 'બધા દૂર કરો',
      addDirectly: 'AI વગર સીધા ઉમેરો',
      analyzeAndAdd: 'વિશ્લેષણ કરી સંગ્રહમાં ઉમેરો',
      analyzingPrefix: 'વિશ્લેષણ ચાલુ છે',
      inspectDossier: 'વિગતવાર નિરીક્ષણ',
    },
    drawer: {
      closeLabel: 'વિગત બંધ કરો',
      textile: 'કાપડ',
      provenance: 'મૂળ સ્રોત',
      craftsmanship: 'કારીગરી',
      editionRun: 'આવૃત્તિ શ્રેણી',
      requestFitting: 'ખાનગી ફિટિંગ માટે વિનંતી કરો',
      fittingInquiryPrefix: 'ખાનગી ફિટિંગ વિનંતી:',
    },
    atelier: {
      kicker: 'શાહી અટેલિયર · તત્વજ્ઞાન',
      heading: 'સંયમ એ જ કારીગરીનું સર્વોચ્ચ શિખર છે.',
      p1: 'મોસમી દેખાડાથી પર રહીને, દશારામ એક ખાનગી અને રાજસી પરિધાન પરંપરા તરીકે કાર્ય કરે છે. દરેક વસ્ત્રની રચના બારીક લિનન ડ્રાફ્ટિંગ પર સંપૂર્ણ માપ અને સંતુલન સાથે કરવામાં આવે છે.',
      p2: 'અમે બિએલા અને ક્યોટોના શ્રેષ્ઠ વણાટકામમાંથી ડબલ-ફેસ્ડ કશ્મીરી, મેરિનો ક્રેપ અને ચાર-પ્લાય મલબેરી સિલ્ક ખાસ મર્યાદિત આવૃત્તિ માટે અનામત રાખીએ છીએ. દરેક પરિધાન એક જ માસ્ટર ટેલર દ્વારા હાથથી તૈયાર કરવામાં આવે છે.',
      metrics: [
        { value: '42 કલાક', label: 'દરેક ટેલર્ડ ઓવરકોટ પર હાથની સૂક્ષ્મ કારીગરી' },
        { value: '18 પીસ', label: 'દરેક ક્રમાંકિત આવૃત્તિ માટે વૈશ્વિક મર્યાદા' },
        { value: '3 સલોન', label: 'મિલાન, ક્યોટો અને ન્યૂયોર્કમાં ખાનગી ફિટિંગ વોલ્ટ' },
      ],
      vaultTitle: 'શાહી કુચર વોલ્ટ · ખાનગી સલોન',
      vaultEdition: 'આવૃત્તિ IV',
      vaultLeftNote: 'હાથથી કંડારેલું શેમ્પેન ગોલ્ડ બુલિયન',
      vaultRightNote: 'શાહી ઓબ્સિડિયન વેલ્વેટ અને કશ્મીરી',
      vaultAlt: 'દશારામ શાહી ઓબ્સિડિયન વેલ્વેટ અને સુવર્ણ ભરતકામ ધરાવતો રાજસી ઓવરકોટ',
    },
    membership: {
      kicker: 'ખાનગી પ્રવેશ',
      heading: 'સભ્યપદ અને ઇનર સર્કલ પ્રવેશ',
      subtitle:
        'અટેલિયરની સર્વોચ્ચ ગુણવત્તા અને વિશિષ્ટ કાપડ ફાળવણી જાળવવા માટે દશારામ દર વર્ષે અત્યંત મર્યાદિત સભ્યોને જ પ્રવેશ આપે છે.',
      tiers: [
        {
          id: 'member',
          name: 'હાઉસ મેમ્બર',
          annualDues: '$4,500 / વર્ષ',
          allocation: 'માત્ર 240 સભ્યો માટે મર્યાદિત',
          summary:
            'મર્યાદિત મોસમી આવૃત્તિઓનો પ્રાથમિક પ્રવેશ, મિલાન, ક્યોટો અને ન્યૂયોર્કમાં સીધી સલોન મુલાકાત અને વિશેષ ઓલ્ટરેશન સેવા.',
          privileges: [
            'મોસમી રિલીઝ પહેલાં ૭૨ કલાક અગાઉ ખાનગી ડિજિટલ ડોઝિયર પ્રવેશ',
            'તમામ ક્રમાંકિત આવૃત્તિઓમાં ખાતરીપૂર્વક ફાળવણીની તક',
            'કોઈપણ દશારામ સલોનમાં નિઃશુલ્ક હસ્ત-ટેલર્ડ સુધારા',
            'ઓબ્સિડિયન લિનનમાં વાર્ષિક આર્કાઇવલ ફેબ્રિક સ્વોચ પોર્ટફોલિયો',
            'ખાનગી મોસમી ટ્રંક પ્રદર્શન માટે વિશેષ આમંત્રણ',
          ],
          selectLabel: 'હાઉસ મેમ્બર પસંદ કરો',
          selectedLabel: 'પસંદ કરેલ — હાઉસ મેમ્બર માટે અરજી કરો',
        },
        {
          id: 'inner-circle',
          name: 'ઇનર સર્કલ',
          annualDues: '$14,000 / વર્ષ',
          allocation: 'માત્ર 45 સભ્યો માટે મર્યાદિત',
          summary:
            'અમર્યાદિત બેસ્પોક કમિશન અધિકાર, મિલાન વોલ્ટમાં વ્યક્તિગત માસ્ટર પેટર્ન સંગ્રહ અને સીધું મિલ ફેબ્રિક રિઝર્વેશન.',
          privileges: [
            'મિલાન વોલ્ટમાં કાયમી ધોરણે સુરક્ષિત વ્યક્તિગત માસ્ટર પેટર્ન',
            'વિશ્વભરમાં તમારા નિવાસસ્થાને ખાનગી ફિટિંગ વ્યવસ્થા',
            'બિએલા અને ક્યોટોના ખાસ લૂમ સાથે એકમાત્ર બેસ્પોક પરિધાન',
            'દશારામ ક્રિએટિવ ડિરેક્ટર સાથે સીધી ત્રિમાસિક પરામર્શ',
            'આજીવન નિઃશુલ્ક રિસ્ટોરેશન, પ્રેસિંગ અને આર્કાઇવલ સંભાળ',
          ],
          selectLabel: 'ઇનર સર્કલ પસંદ કરો',
          selectedLabel: 'પસંદ કરેલ — ઇનર સર્કલ માટે અરજી કરો',
        },
      ],
      formKicker: 'અરજી પત્રક',
      formHeading: 'ખાનગી પ્રવેશ અને ફિટિંગ વિનંતી',
      formDescription:
        'દરેક વિનંતીની સમીક્ષા અમારી સલોન સમિતિ દ્વારા વ્યક્તિગત રીતે કરવામાં આવે છે. મંજૂર સભ્યોને ખાનગી ફિટિંગ આમંત્રણ પાઠવવામાં આવે છે.',
      directInquiries: 'ડેમો પૂછપરછ · demo@dasaram.example',
      privateLine: 'ડેમો નંબર · +91 00000 00000',
      fullNameLabel: 'પૂરું નામ',
      fullNamePlaceholder: 'દા.ત. રાજવીર સિંહ',
      emailLabel: 'ખાનગી ઇમેઇલ',
      emailPlaceholder: 'name@domain.com',
      mobileLabel: 'મોબાઇલ નંબર',
      mobilePlaceholder: '+91 98765 43210',
      preferredSalonLabel: 'પસંદગીનું સલોન',
      salons: [
        { value: 'Milan', label: 'મિલાન · વિયા બોર્ગોસ્પેસો' },
        { value: 'Kyoto', label: 'ક્યોટો · હિગાશિયામા પ્રાઇવેટ હાઉસ' },
        { value: 'New York', label: 'ન્યૂયોર્ક · અપર ઇસ્ટ સાઇડ વોલ્ટ' },
      ],
      noteLabel: 'સંદર્ભ અથવા ફિટિંગ નોંધ (વૈકલ્પિક)',
      notePlaceholder: 'કોઈ ખાસ પરિધાન અથવા પસંદગીના સમયની નોંધ અહીં લખો.',
      confidentialNote: 'તમારી તમામ વિગતો સંપૂર્ણપણે ગોપનીય રહેશે.',
      submitButton: 'વિનંતી મોકલો',
      teamContactNote: 'Our team will contact you as soon as possible. (અમારી ટીમ શક્ય તેટલી વહેલી તકે તમારો સંપર્ક કરશે.)',
      validationError: 'કૃપા કરીને તમારું પૂરું નામ, મોબાઇલ નંબર અને માન્ય ઇમેઇલ દાખલ કરો.',
      successRefPrefix: 'નોંધણી ક્રમાંક · સંદર્ભ',
      successHeading: 'તમારી વિનંતી પ્રાપ્ત થઈ ગઈ છે',
      successBody: (name, city, mobile, email) =>
        `આભાર, ${name}. અમારા ${city} સલોન પ્રતિનિધિએ તમારી ખાનગી પ્રવેશ અને ફિટિંગ વિનંતી નોંધી લીધી છે અને ${mobile} અથવા ${email} પર સંપર્ક કરશે. Our team will contact you as soon as possible.`,
      submitAnother: 'બીજી વિનંતી મોકલો',
      pressHeading: 'પ્રેસ અને વિશિષ્ટ આશ્રયદાતાઓ',
      quotes: [
        {
          id: 'quote-1',
          quote:
            'દશારામ સમજે છે કે સાચી ભવ્યતાને કોઈ દેખાડાની જરૂર હોતી નથી. મિલાનમાં એક જ ફિટિંગ પછી તેમનો ડબલ-ફેસ્ડ કશ્મીરી કોટ મારા સમગ્ર વોર્ડરોબનો મુખ્ય હિસ્સો બની ગયો.',
          author: 'હેનરિક લિન્ડહોમ',
          role: 'મેનેજિંગ પાર્ટનર',
          organization: 'નોર્ડિક આર્કિટેક્ચરલ ટ્રસ્ટ, ઝ્યુરિખ',
        },
        {
          id: 'quote-2',
          quote:
            'આધુનિક સમયમાં આવો શાહી સંયમ ભાગ્યે જ જોવા મળે છે. દરેક લેપેલ, સિલાઈ અને બ્રાસ ક્લાસ્પ દાયકાઓ સુધી ટકી રહે તે રીતે ઘડાયેલ છે.',
          author: 'ક્લેર મોન્ટફોર્ટ',
          role: 'વરિષ્ઠ મેન્સવેર અને કુચર વિવેચક',
          organization: 'રિવ્યુ અટેલિયર, પેરિસ',
        },
        {
          id: 'quote-3',
          quote:
            'ક્યોટોની ખાનગી ટેક્સટાઇલ ચર્ચાથી લઈને ટોક્યોમાં અંતિમ પરિધાન પહોંચાડવા સુધી, દશારામની ચોકસાઈ અને ગોપનીયતા અજોડ છે.',
          author: 'કેન્જી તાકાહાશી',
          role: 'મુખ્ય સંગ્રાહક',
          organization: 'કુરોદા કન્ટેમ્પરરી ફાઉન્ડેશન, ટોક્યો',
        },
      ],
    },
    contact: {
      kicker: 'ખાનગી સલોન',
      heading: 'માત્ર અગાઉથી મુલાકાત દ્વારા',
      salons: [
        {
          city: 'મિલાન',
          address: 'વિયા બોર્ગોસ્પેસો ૧૪, કોર્ટયાર્ડ II',
          hours: 'મંગળવાર – શનિવાર · ખાનગી મુલાકાત',
        },
        {
          city: 'ક્યોટો',
          address: 'હિગાશિયામા-કુ ટેક્સટાઇલ હાઉસ',
          hours: 'બુધવાર – શનિવાર · ખાનગી મુલાકાત',
        },
        {
          city: 'ન્યૂયોર્ક',
          address: 'ઇસ્ટ ૭૪મી સ્ટ્રીટ, પેન્ટહાઉસ વોલ્ટ',
          hours: 'મંગળવાર – શનિવાર · ખાનગી મુલાકાત',
        },
      ],
      dispatchKicker: 'ખાનગી સમાચાર પત્રિકા',
      dispatchHeading: 'મોસમી આર્કાઇવલ નોંધો',
      dispatchBody:
        'નવી ક્રમાંકિત આવૃત્તિઓ, કાપડના ઇતિહાસ અને ખાનગી સલોન તારીખોની વર્ષમાં ચાર વિશેષ જાણકારી.',
      dispatchSuccess: 'તમારું ઇમેઇલ દશારામ ખાનગી પત્રિકામાં નોંધાઈ ગયું છે.',
      dispatchPlaceholder: 'ખાનગી ઇમેઇલ સરનામું',
      subscribeButton: 'જોડાઓ',
      dispatchError: 'કૃપા કરીને માન્ય ઇમેઇલ સરનામું દાખલ કરો.',
      footerTagline: 'શાહી ખાનગી કુચર આર્કિટેક્ચર · આવૃત્તિ IV · દશારામ હાઉસ.',
      conciergeLink: 'ઇન્સ્ટાગ્રામ · કોન્સિયર્જ',
      exportHtml: 'સ્ટેટિક HTML ડાઉનલોડ',
      disclaimerTitle: 'મહત્વપૂર્ણ સૂચના · Portfolio Showcase Notice',
      disclaimerBody:
        'This website does not sell any products or services. We have created this website solely to showcase our website design and development skills. Please do not submit any private or sensitive personal information. (આ વેબસાઇટ કોઈપણ પ્રોડક્ટ કે સર્વિસ વેચતી નથી. અમે ફક્ત અમારી વેબસાઇટ બનાવવાની કુશળતા દર્શાવવા માટે આ વેબસાઇટ બનાવી છે, કૃપા કરીને અહીં કોઈ ખાનગી માહિતી આપવી નહીં.)',
    },
    quickContact: {
      dockAriaLabel: 'ઝડપી સંપર્ક વિકલ્પો',
      whatsapp: 'વોટ્સએપ',
      call: 'કૉલ કરો',
      email: 'ઇમેઇલ',
      whatsappPrefill: 'નમસ્તે દશારામ, હું તમારી વેબસાઇટ વિશે સંપર્ક કરવા માંગું છું.',
      emailSubject: 'પૂછપરછ — દશારામ',
      emailBody: 'નમસ્તે દશારામ ટીમ,\n\nમેં તમારી વેબસાઇટ જોઈ અને સંપર્ક કરવા માંગું છું.',
      socialKicker: 'જોડાઓ અને ફોલો કરો',
      socialHeading: 'અમારા સોશિયલ મીડિયા',
    },
    pieceTranslations: {
      'outfit-01-obsidian-brocade-tuxedo': {
        name: 'ઓબ્સિડિયન બ્રોકેડ થ્રી-પીસ શાહી ટક્સીડો',
        tagline:
          'એમ્બોસ્ડ બ્લેક જેકાર્ડ પીક લેપેલ, મેચિંગ બ્રોકેડ વેસ્ટકોટ, જ્વેલ ટાઈ પિન અને સિલ્વર પોકેટ ચેઇન સાથે.',
      },
      'outfit-02-silent-dominion-greatcoat': {
        name: 'સાયલન્ટ ડોમિનિયન નોયર ગ્રેટકોટ અને ફુલ સ્યુટ',
        tagline:
          'ઊંડા ક્રિમસન દમાસ્ક અસ્તર અને એન્ટિક સિલ્વર શોલ્ડર ચેઇન સાથે ફ્લોર-લેન્થ મેટ બ્લેક ગ્રેટકોટ.',
      },
      'outfit-03-crimson-lined-sovereign-overcoat': {
        name: 'ક્રિમસન-લાઇન્ડ ઓબ્સિડિયન સોવરિન ઓવરકોટ સ્યુટ',
        tagline:
          'બર્ગન્ડી સિલ્ક અસ્તર ધરાવતો લોંગલાઇન બ્લેક કોટ, ક્રિમસન શર્ટ અને રૂબી-ચેઇન વેસ્ટકોટ સાથે.',
      },
      'outfit-04-imperial-ivory-gold-couture': {
        name: 'ઇમ્પિરિયલ આઇવરી અને સુવર્ણ કુચર સ્યુટ',
        tagline:
          'લેપેલ અને છાતી પર ત્રિ-પરિમાણીય સુવર્ણ વનસ્પતિ ભરતકામથી સુશોભિત શુદ્ધ આઇવરી શાહી સ્યુટ.',
      },
      'outfit-05-celestial-obsidian-bandhgala-suit': {
        name: 'સેલેસ્ટિયલ ઓબ્સિડિયન એમ્બ્રોઇડર્ડ બંધગલા સ્યુટ',
        tagline:
          'કોલર અને ટ્રાઉઝર પર શિલ્પમય સિલ્વર વેલ ભરતકામ સાથે મિડનાઇટ સ્ટાર-વીવ બંધગલા સ્યુટ.',
      },
      'outfit-06-kyoto-ink-draped-suit': {
        name: 'ક્યોટો ઇન્ક-એમ્બ્રોઇડર્ડ અસમમિત ડ્રેપ્ડ સ્યુટ',
        tagline:
          'નાઇફ-પ્લીટેડ લેપેલ, ઇન્ક-બ્રશ વાંસની કલાત્મક ભરતકામ અને એસ્પ્રેસો સિલ્ક ડ્રેપ સાથે આઇવરી સ્યુટ.',
      },
      'outfit-07-royal-burgundy-pearl-shawl-jacket': {
        name: 'રોયલ બર્ગન્ડી પર્લ-એમ્બ્રોઇડર્ડ શોલ જેકેટ',
        tagline:
          'આઇવરી શોલ કોલર અને મોતી-ક્રિસ્ટલ ભરતકામથી સજ્જ ડબલ-બ્રેસ્ટેડ ગાલા ડિનર જેકેટ.',
      },
      'outfit-08-burgundy-sovereign-capesuit': {
        name: 'બર્ગન્ડી સોવરિન કેપસ્યુટ અને થ્રી-પીસ સેટ',
        tagline:
          'બ્લેક બરોક એમ્બ્રોઇડર્ડ લેપેલ અને ફ્લોર-લેન્થ ઓપેરા કેપ સાથે રાજસી વાઇન થ્રી-પીસ સ્યુટ.',
      },
      'outfit-09-nocturne-starlight-bandhgala-jacket': {
        name: 'નોક્ટર્ન સ્ટારલાઇટ અસમમિત બંધગલા જેકેટ',
        tagline:
          'માઇક્રો-શિમર મિડનાઇટ વૂલ-સિલ્ક અને સિલ્વર બ્રોચ સાથે મેન્ડરિન-કોલર રેપ જેકેટ.',
      },
      'outfit-10-emerald-pinstripe-evening-suit': {
        name: 'એમરલ્ડ પિનસ્ટ્રાઇપ ડબલ-બ્રેસ્ટેડ ઇવનિંગ સ્યુટ',
        tagline:
          'પોલિશ્ડ ગોલ્ડ બટન સાથે ફોરેસ્ટ-એમરલ્ડ બ્લેઝર અને શાર્પ બ્લેક ફ્લેર્ડ ટ્રાઉઝર.',
      },
      'outfit-11-noir-pinstripe-ivory-flare-suit': {
        name: 'નોયર પિનસ્ટ્રાઇપ ડબલ-બ્રેસ્ટેડ અને આઇવરી ફ્લેર સ્યુટ',
        tagline:
          'સુવર્ણ હાર્ડવેર સાથે ક્લાસિક બ્લેક પિનસ્ટ્રાઇપ બ્લેઝર અને આઇવરી વાઇડ-ફ્લેર ટ્રાઉઝર.',
      },
      'outfit-12-charcoal-wool-winter-ensemble': {
        name: 'ચારકોલ વૂલ ઓવરકોટ અને વિન્ટર સલોન સેટ',
        tagline:
          'રિબ્ડ બ્લેક નીટવેર, જેકાર્ડ સ્કાર્ફ અને ક્રાઉન લેપેલ ચેઇન સાથે ચારકોલ મેલ્ટન ઓવરકોટ.',
      },
      'outfit-13-ivory-pinstripe-blazer-set': {
        name: 'આઇવરી પિનસ્ટ્રાઇપ ડબલ-બ્રેસ્ટેડ બ્લેઝર સેટ',
        tagline:
          'બ્લેક ટર્ટલનેક અને ક્રિસ્પ ટેલર્ડ બ્લેક ટ્રાઉઝર પર ઓફ-વ્હાઇટ પિનસ્ટ્રાઇપ બ્લેઝર.',
      },
      'outfit-14-obsidian-leather-blouson-ensemble': {
        name: 'ઓબ્સિડિયન લેધર બ્લાઉસન અને વાઇડ-લેગ સેટ',
        tagline:
          'મેટ બ્લેક લેધર ઝિપ જેકેટ, વ્હાઇટ ટી અને રિલેક્સ્ડ પ્લીટેડ બ્લેક ટ્રાઉઝર.',
      },
      'outfit-15-camel-safari-jacket-flare-set': {
        name: 'કેમલ સફારી-ટેલર્ડ જેકેટ અને બ્લેક ફ્લેર સેટ',
        tagline:
          'બ્લેક બટન અને ઝિપ એક્સેન્ટ સાથે કેમલ સ્ટ્રક્ચર્ડ જેકેટ અને ફ્લેર્ડ બ્લેક ટ્રાઉઝર.',
      },
      'outfit-16-ivory-pinstripe-burgundy-suit': {
        name: 'આઇવરી પિનસ્ટ્રાઇપ ડબલ-બ્રેસ્ટેડ બર્ગન્ડી સ્યુટ',
        tagline:
          'ગોલ્ડ ડોમ બટન ધરાવતો આઇવરી પિનસ્ટ્રાઇપ ટુ-પીસ સ્યુટ અને ઊંડો બર્ગન્ડી શર્ટ.',
      },
      'outfit-17-black-gold-motorsport-capsule': {
        name: 'બ્લેક અને ગોલ્ડ મોટરસ્પોર્ટ સ્ટ્રીટવેર કેપ્સ્યુલ',
        tagline:
          'ગોલ્ડ ક્રેસ્ટ ભરતકામ સાથે બ્લેક હૂડેડ બોમ્બર જેકેટ અને એમ્બ્રોઇડર્ડ કાર્ગો ડેનિમ.',
      },
      'outfit-18-monochrome-ombre-resort-set': {
        name: 'મોનોક્રોમ ઓમ્બ્રે રિસોર્ટ શર્ટ અને ટેલર્ડ સેટ',
        tagline:
          'વ્હાઇટ-ટુ-ઓબ્સિડિયન ગ્રેડિયન્ટ શર્ટ, સ્લિમ બ્લેક પ્લીટેડ ટ્રાઉઝર અને લોફર્સ.',
      },
      'outfit-19-coastal-white-linen-capsule': {
        name: 'કોસ્ટલ વ્હાઇટ લિનન અને સેન્ડ ટ્રાઉઝર કેપ્સ્યુલ',
        tagline:
          'શુદ્ધ સફેદ લિનન શર્ટ, નેચરલ ઓટમીલ લિનન ટ્રાઉઝર અને સ્વેડ ક્લોગ્સ.',
      },
      'outfit-20-regal-ivory-blazer-gold-chain': {
        name: 'રીગલ આઇવરી ટેલર્ડ બ્લેઝર અને ગોલ્ડ ચેઇન લુક',
        tagline:
          'ગોલ્ડ ડોમ બટન, શેમ્પેન પોકેટ સ્ક્વેર અને ગોલ્ડ લેપેલ ચેઇન સાથે આઇવરી બ્લેઝર.',
      },
      'outfit-21-obsidian-brocade-tuxedo-archive-ii': {
        name: 'ઓબ્સિડિયન બ્રોકેડ થ્રી-પીસ ટક્સીડો (આર્કાઇવ II)',
        tagline:
          'એમ્બોસ્ડ બ્લેક લેપેલ અને પોકેટ ચેઇન સાથે શાહી ટક્સીડોની બીજી આર્કાઇવ પ્લેટ.',
      },
      'outfit-22-ivory-pinstripe-blazer-archive-ii': {
        name: 'આઇવરી પિનસ્ટ્રાઇપ બ્લેઝર સેટ (આર્કાઇવ II)',
        tagline:
          'બ્લેક ટર્ટલનેક અને ટેલર્ડ ટ્રાઉઝર સાથે આઇવરી પિનસ્ટ્રાઇપ બ્લેઝરની બીજી આર્કાઇવ પ્લેટ.',
      },
    },
  },

  hi: {
    brandName: 'दशाराम',
    nav: {
      collections: 'संग्रह',
      atelier: 'शाही अटेलीयर',
      membership: 'सदस्यता',
      contact: 'संपर्क',
      requestAccess: 'प्रवेश अनुरोध',
      languageLabel: 'भाषा',
      openMenu: 'मेनू खोलें',
      closeMenu: 'मेनू बंद करें',
    },
    hero: {
      kicker: 'मिलान · क्योटो · न्यूयॉर्क — शाही निजी कुट्यूर हाउस',
      headline: 'ऑब्सिडियन और स्वर्ण में राजसी शिल्पकला।',
      description:
        'दशाराम उन विशिष्ट संरक्षकों के लिए सीमित संख्या में राजसी परिधान गढ़ता है, जो गरिमा को मौन, उत्तम वस्त्र और शाश्वत सौंदर्य में मापते हैं।',
      enterHouse: 'शाही संग्रह देखें',
      requestAccess: 'निजी प्रवेश अनुरोध',
    },
    collections: {
      kicker: 'संस्करण IV · शाही अभिलेखागार',
      heading: 'शाश्वत गरिमा के विशिष्ट परिधान',
      categories: {
        All: 'सभी',
        Outerwear: 'ओवरकोट एवं जैकेट',
        Tailoring: 'शाही टेलरिंग',
        Evening: 'राजसी संध्या',
        Objects: 'विशिष्ट वस्तुएँ',
      },
      uploadButton: 'आउटफिट फ़ोटो अपलोड करें',
      closeUploader: 'अपलोडर बंद करें',
      uploaderTitle: 'आउटफिट फ़ोटो क्यूरेट और रैंक करें',
      uploaderSubtitle:
        'एक साथ २२ से अधिक आउटफिट फ़ोटो चुनें (JPG, PNG, WebP)। प्रत्येक फ़ोटो का विश्लेषण कर सर्वश्रेष्ठ क्रम और ₹ INR मूल्य के साथ संग्रह में जोड़ा जाएगा।',
      clearUploaded: 'अपलोड किए गए हटाएँ',
      dropTitle: 'आउटफिट फ़ोटो यहाँ छोड़ें या फ़ाइलें चुनें',
      dropSubtitle: 'एक साथ २२ फ़ोटो चुनने की सुविधा · मूल अनुपात सुरक्षित रहता है',
      selectFromDevice: 'डिवाइस से फ़ोटो चुनें',
      photosQueued: 'फ़ोटो चयनित हैं',
      removeAll: 'सभी हटाएँ',
      addDirectly: 'AI के बिना सीधे जोड़ें',
      analyzeAndAdd: 'विश्लेषण कर संग्रह में जोड़ें',
      analyzingPrefix: 'विश्लेषण जारी है',
      inspectDossier: 'विस्तृत विवरण देखें',
    },
    drawer: {
      closeLabel: 'विवरण बंद करें',
      textile: 'वस्त्र',
      provenance: 'उद्गम',
      craftsmanship: 'कारीगरी',
      editionRun: 'संस्करण श्रृंखला',
      requestFitting: 'निजी फिटिंग का अनुरोध करें',
      fittingInquiryPrefix: 'निजी फिटिंग अनुरोध:',
    },
    atelier: {
      kicker: 'शाही अटेलीयर · दर्शन',
      heading: 'संयम ही शिल्पकला का सर्वोच्च शिखर है।',
      p1: 'मौसमी आडंबर से परे, दशाराम एक निजी राजसी परिधान परंपरा के रूप में कार्य करता है। प्रत्येक परिधान की रचना भारी लिनन ड्राफ्टिंग पर सटीक अनुपात और संतुलन से की जाती है।',
      p2: 'हम बिएला और क्योटो के श्रेष्ठ करघों से डबल-फेस्ड कश्मीरी, हाई-ट्विस्ट मेरिनो क्रेप और चार-प्लाई मलबरी सिल्क सीमित संस्करणों के लिए आरक्षित रखते हैं। प्रत्येक वस्त्र एक ही मास्टर टेलर द्वारा हाथ से गढ़ा जाता है।',
      metrics: [
        { value: '42 घंटे', label: 'प्रत्येक टेलर्ड ओवरकोट पर सूक्ष्म हस्त-कारीगरी' },
        { value: '18 परिधान', label: 'प्रत्येक क्रमांकित संस्करण की वैश्विक सीमा' },
        { value: '3 सैलून', label: 'मिलान, क्योटो और न्यूयॉर्क में निजी फिटिंग वॉल्ट' },
      ],
      vaultTitle: 'शाही कुट्यूर वॉल्ट · निजी सैलून',
      vaultEdition: 'संस्करण IV',
      vaultLeftNote: 'हस्त-निर्मित शैम्पेन गोल्ड बुलियन',
      vaultRightNote: 'शाही ऑब्सिडियन वेलवेट एवं कश्मीरी',
      vaultAlt: 'दशाराम शाही ऑब्सिडियन वेलवेट और स्वर्ण कढ़ाई वाला राजसी ओवरकोट',
    },
    membership: {
      kicker: 'निजी प्रवेश',
      heading: 'सदस्यता एवं इनर सर्कल प्रवेश',
      subtitle:
        'अटेलीयर की उत्कृष्टता और विशेष वस्त्र आवंटन बनाए रखने हेतु दशाराम प्रतिवर्ष अत्यंत सीमित संरक्षकों को ही प्रवेश देता है।',
      tiers: [
        {
          id: 'member',
          name: 'हाउस मेंबर',
          annualDues: '$4,500 / वर्ष',
          allocation: 'केवल 240 संरक्षकों तक सीमित',
          summary:
            'सीमित मौसमी संस्करणों तक प्राथमिक पहुँच, मिलान, क्योटो और न्यूयॉर्क सैलून में सीधी भेंट एवं प्राथमिकता अल्टरेशन।',
          privileges: [
            'मौसमी रिलीज़ से ७२ घंटे पूर्व निजी डिजिटल डोज़ियर की पहुँच',
            'सभी क्रमांकित संस्करणों में सुनिश्चित आवंटन अवसर',
            'किसी भी दशाराम सैलून में निःशुल्क हस्त-टेलर्ड सुधार',
            'ऑब्सिडियन लिनन में वार्षिक आर्काइवल फैब्रिक स्वॉच पोर्टफोलियो',
            'निजी मौसमी ट्रंक प्रदर्शनी हेतु विशिष्ट आमंत्रण',
          ],
          selectLabel: 'हाउस मेंबर चुनें',
          selectedLabel: 'चयनित — हाउस मेंबर हेतु आवेदन करें',
        },
        {
          id: 'inner-circle',
          name: 'इनर सर्कल',
          annualDues: '$14,000 / वर्ष',
          allocation: 'केवल 45 संरक्षकों तक सीमित',
          summary:
            'असीमित बेस्पोक कमीशन विशेषाधिकार, मिलान वॉल्ट में व्यक्तिगत मास्टर पैटर्न संरक्षण और सीधा मिल फैब्रिक आरक्षण।',
          privileges: [
            'मिलान वॉल्ट में स्थायी रूप से संरक्षित व्यक्तिगत मास्टर पैटर्न',
            'विश्वभर में आपके निवास पर निजी फिटिंग की व्यवस्था',
            'बिएला एवं क्योटो के आरक्षित लूम से अद्वितीय बेस्पोक परिधान',
            'दशाराम क्रिएटिव डायरेक्टर के साथ सीधी त्रैमासिक परामर्श',
            'आजीवन निःशुल्क रिस्टोरेशन, प्रेसिंग एवं आर्काइवल देखभाल',
          ],
          selectLabel: 'इनर सर्कल चुनें',
          selectedLabel: 'चयनित — इनर सर्कल हेतु आवेदन करें',
        },
      ],
      formKicker: 'आवेदन पत्र',
      formHeading: 'निजी प्रवेश एवं फिटिंग अनुरोध',
      formDescription:
        'प्रत्येक अनुरोध की समीक्षा हमारी सैलून सदस्यता समिति द्वारा व्यक्तिगत रूप से की जाती है। स्वीकृत संरक्षकों को निजी फिटिंग निमंत्रण भेजा जाता है।',
      directInquiries: 'डेमो पूछताछ · demo@dasaram.example',
      privateLine: 'डेमो नंबर · +91 00000 00000',
      fullNameLabel: 'पूरा नाम',
      fullNamePlaceholder: 'उदा. देवव्रत सिंह',
      emailLabel: 'निजी ईमेल',
      emailPlaceholder: 'name@domain.com',
      mobileLabel: 'मोबाइल नंबर',
      mobilePlaceholder: '+91 98765 43210',
      preferredSalonLabel: 'पसंदीदा सैलून',
      salons: [
        { value: 'Milan', label: 'मिलान · विया बोर्गोस्पेसो' },
        { value: 'Kyoto', label: 'क्योटो · हिगाशियामा प्राइवेट हाउस' },
        { value: 'New York', label: 'न्यूयॉर्क · अपर ईस्ट साइड वॉल्ट' },
      ],
      noteLabel: 'संदर्भ अथवा फिटिंग टिप्पणी (वैकल्पिक)',
      notePlaceholder: 'किसी विशेष परिधान अथवा पसंदीदा समय का उल्लेख यहाँ करें।',
      confidentialNote: 'आपकी सभी जानकारी पूर्णतः गोपनीय रहेगी।',
      submitButton: 'अनुरोध भेजें',
      teamContactNote:
        'Our team will contact you as soon as possible. (हमारी टीम यथाशीघ्र आपसे संपर्क करेगी।)',
      validationError: 'कृपया अपना पूरा नाम, मोबाइल नंबर और मान्य ईमेल पता दर्ज करें।',
      successRefPrefix: 'पंजीकरण संदर्भ',
      successHeading: 'आपका अनुरोध प्राप्त हो गया है',
      successBody: (name, city, mobile, email) =>
        `धन्यवाद, ${name}। हमारे ${city} सैलून प्रतिनिधि ने आपका निजी प्रवेश एवं फिटिंग अनुरोध दर्ज कर लिया है और शीघ्र ही ${mobile} अथवा ${email} पर संपर्क करेंगे। Our team will contact you as soon as possible.`,
      submitAnother: 'अन्य अनुरोध भेजें',
      pressHeading: 'प्रेस एवं विशिष्ट संरक्षक',
      quotes: [
        {
          id: 'quote-1',
          quote:
            'दशाराम जानता है कि सच्ची भव्यता को आडंबर की आवश्यकता नहीं होती। मिलान में एक ही फिटिंग के बाद उनका डबल-फेस्ड कश्मीरी कोट मेरे संपूर्ण वॉर्डरोब का आधार बन गया।',
          author: 'हेनरिक लिंडहोम',
          role: 'मैनेजिंग पार्टनर',
          organization: 'नॉर्डिक आर्किटेक्चरल ट्रस्ट, ज़्यूरिख',
        },
        {
          id: 'quote-2',
          quote:
            'आधुनिक युग में ऐसा राजसी संयम दुर्लभ है। हर लैपेल, सिलाई और ब्रास क्लास्प दशकों तक टिकने के लिए गढ़ा गया प्रतीत होता है।',
          author: 'क्लेयर मोंटफोर्ट',
          role: 'वरिष्ठ मेन्सवियर एवं कुट्यूर समीक्षक',
          organization: 'रिव्यू अटेलीयर, पेरिस',
        },
        {
          id: 'quote-3',
          quote:
            'क्योटो के निजी वस्त्र परामर्श से लेकर टोक्यो में अंतिम परिधान पहुँचने तक, दशाराम की परिशुद्धता और गोपनीयता अतुलनीय है।',
          author: 'केंजी ताकाहाशी',
          role: 'मुख्य संग्राहक',
          organization: 'कुरोदा कंटेम्परेरी फाउंडेशन, टोक्यो',
        },
      ],
    },
    contact: {
      kicker: 'निजी सैलून',
      heading: 'केवल पूर्व नियुक्ति द्वारा',
      salons: [
        {
          city: 'मिलान',
          address: 'विया बोर्गोस्पेसो १४, कोर्टयार्ड II',
          hours: 'मंगलवार – शनिवार · निजी भेंट',
        },
        {
          city: 'क्योटो',
          address: 'हिगाशियामा-कू टेक्सटाइल हाउस',
          hours: 'बुधवार – शनिवार · निजी भेंट',
        },
        {
          city: 'न्यूयॉर्क',
          address: 'ईस्ट ७४वीं स्ट्रीट, पेंटहाउस वॉल्ट',
          hours: 'मंगलवार – शनिवार · निजी भेंट',
        },
      ],
      dispatchKicker: 'निजी समाचार पत्रिका',
      dispatchHeading: 'मौसमी अभिलेखीय टिप्पणियाँ',
      dispatchBody:
        'नए क्रमांकित संस्करणों, वस्त्र परंपरा और निजी सैलून तिथियों की वर्ष में चार विशिष्ट सूचनाएँ।',
      dispatchSuccess: 'आपका ईमेल दशाराम निजी पत्रिका में पंजीकृत हो गया है।',
      dispatchPlaceholder: 'निजी ईमेल पता',
      subscribeButton: 'सदस्य बनें',
      dispatchError: 'कृपया मान्य ईमेल पता दर्ज करें।',
      footerTagline: 'शाही निजी कुट्यूर आर्किटेक्चर · संस्करण IV · दशाराम हाउस।',
      conciergeLink: 'इंस्टाग्राम · कॉन्सियर्ज',
      exportHtml: 'स्टैटिक HTML डाउनलोड',
      disclaimerTitle: 'महत्वपूर्ण सूचना · Portfolio Showcase Notice',
      disclaimerBody:
        'This website does not sell any products or services. We have created this website solely to showcase our website design and development skills. Please do not submit any private or sensitive personal information. (यह वेबसाइट कोई भी उत्पाद या सेवा नहीं बेचती है। हमने यह वेबसाइट केवल अपनी वेबसाइट डिज़ाइन और डेवलपमेंट कला प्रदर्शित करने के लिए बनाई है — कृपया इसमें कोई भी निजी जानकारी दर्ज न करें।)',
    },
    quickContact: {
      dockAriaLabel: 'त्वरित संपर्क विकल्प',
      whatsapp: 'व्हाट्सऐप',
      call: 'कॉल करें',
      email: 'ईमेल',
      whatsappPrefill: 'नमस्ते दशाराम, मैं आपकी वेबसाइट के संबंध में संपर्क करना चाहता हूँ।',
      emailSubject: 'पूछताछ — दशाराम',
      emailBody: 'नमस्ते दशाराम टीम,\n\nमैंने आपकी वेबसाइट देखी और आपसे संपर्क करना चाहता हूँ।',
      socialKicker: 'जुड़ें और फ़ॉलो करें',
      socialHeading: 'आधिकारिक सोशल चैनल',
    },
    pieceTranslations: {
      'outfit-01-obsidian-brocade-tuxedo': {
        name: 'ऑब्सिडियन ब्रोकेड थ्री-पीस शाही टक्सीडो',
        tagline:
          'उभरे हुए ब्लैक जैकार्ड पीक लैपेल, मैचिंग ब्रोकेड वेस्टकोट, ज्वेल टाई पिन और सिल्वर पॉकेट चेन के साथ।',
      },
      'outfit-02-silent-dominion-greatcoat': {
        name: 'साइलेंट डोमिनियन नोयर ग्रेटकोट एवं पूर्ण सूट',
        tagline:
          'गहरे क्रिमसन दमास्क अस्तर और एंटीक सिल्वर शोल्डर चेन से सुसज्जित फ्लोर-लेंथ मैट ब्लैक ग्रेटकोट।',
      },
      'outfit-03-crimson-lined-sovereign-overcoat': {
        name: 'क्रिमसन-लाइन्ड ऑब्सिडियन सॉवरेन ओवरकोट सूट',
        tagline:
          'बरगंडी सिल्क अस्तर वाला लॉन्गलाइन ब्लैक कोट, क्रिमसन शर्ट और रूबी-चेन वेस्टकोट के साथ।',
      },
      'outfit-04-imperial-ivory-gold-couture': {
        name: 'इंपीरियल आइवरी एवं स्वर्ण कुट्यूर सूट',
        tagline:
          'लैपेल और वक्ष पर त्रि-आयामी स्वर्ण वनस्पति कढ़ाई से अलंकृत शुद्ध आइवरी शाही सूट।',
      },
      'outfit-05-celestial-obsidian-bandhgala-suit': {
        name: 'सेलेस्टियल ऑब्सिडियन एम्ब्रॉयडर्ड बंदगला सूट',
        tagline:
          'कॉलर और ट्राउज़र पर शिल्पमय सिल्वर बेल कढ़ाई से सज्जित मिडनाइट स्टार-वीव बंदगला सूट।',
      },
      'outfit-06-kyoto-ink-draped-suit': {
        name: 'क्योटो इंक-एम्ब्रॉयडर्ड असमित ड्रेप्ड सूट',
        tagline:
          'नाइफ-प्लीटेड लैपेल, इंक-ब्रश बाँस कढ़ाई और एस्प्रेसो सिल्क ड्रेप के साथ आइवरी सूट।',
      },
      'outfit-07-royal-burgundy-pearl-shawl-jacket': {
        name: 'रॉयल बरगंडी पर्ल-एम्ब्रॉयडर्ड शॉल जैकेट',
        tagline:
          'आइवरी शॉल कॉलर और मोती-क्रिस्टल कढ़ाई से सुसज्जित डबल-ब्रेस्टेड गाला डिनर जैकेट।',
      },
      'outfit-08-burgundy-sovereign-capesuit': {
        name: 'बरगंडी सॉवरेन केपसूट एवं थ्री-पीस सेट',
        tagline:
          'ब्लैक बरोक एम्ब्रॉयडर्ड लैपेल और फ्लोर-लेंथ ओपेरा केप के साथ राजसी वाइन थ्री-पीस सूट।',
      },
      'outfit-09-nocturne-starlight-bandhgala-jacket': {
        name: 'नॉक्टर्न स्टारलाइट असमित बंदगला जैकेट',
        tagline:
          'माइक्रो-शिमर मिडनाइट वूल-सिल्क और सिल्वर ब्रोच के साथ मैंडरिन-कॉलर रैप जैकेट।',
      },
      'outfit-10-emerald-pinstripe-evening-suit': {
        name: 'एमरल्ड पिनस्ट्राइप डबल-ब्रेस्टेड इवनिंग सूट',
        tagline:
          'पॉलिश्ड गोल्ड बटन वाला फॉरेस्ट-एमरल्ड ब्लेज़र और शार्प ब्लैक फ्लेयर्ड ट्राउज़र।',
      },
      'outfit-11-noir-pinstripe-ivory-flare-suit': {
        name: 'नोयर पिनस्ट्राइप डबल-ब्रेस्टेड एवं आइवरी फ्लेयर सूट',
        tagline:
          'स्वर्ण हार्डवेयर वाला क्लासिक ब्लैक पिनस्ट्राइप ब्लेज़र और आइवरी वाइड-फ्लेयर ट्राउज़र।',
      },
      'outfit-12-charcoal-wool-winter-ensemble': {
        name: 'चारकोल वूल ओवरकोट एवं विंटर सैलून सेट',
        tagline:
          'रिब्ड ब्लैक निटवियर, जैकार्ड स्कार्फ और क्राउन लैपेल चेन के साथ चारकोल मेल्टन ओवरकोट।',
      },
      'outfit-13-ivory-pinstripe-blazer-set': {
        name: 'आइवरी पिनस्ट्राइप डबल-ब्रेस्टेड ब्लेज़र सेट',
        tagline:
          'ब्लैक टर्टलनेक और क्रिस्प टेलर्ड ब्लैक ट्राउज़र पर ऑफ-व्हाइट पिनस्ट्राइप ब्लेज़र।',
      },
      'outfit-14-obsidian-leather-blouson-ensemble': {
        name: 'ऑब्सिडियन लेदर ब्लाउसन एवं वाइड-लेग सेट',
        tagline:
          'मैट ब्लैक लेदर ज़िप जैकेट, व्हाइट टी और रिलैक्स्ड प्लीटेड ब्लैक ट्राउज़र।',
      },
      'outfit-15-camel-safari-jacket-flare-set': {
        name: 'कैमल सफारी-टेलर्ड जैकेट एवं ब्लैक फ्लेयर सेट',
        tagline:
          'ब्लैक बटन और ज़िप एक्सेंट के साथ कैमल स्ट्रक्चर्ड जैकेट और फ्लेयर्ड ब्लैक ट्राउज़र।',
      },
      'outfit-16-ivory-pinstripe-burgundy-suit': {
        name: 'आइवरी पिनस्ट्राइप डबल-ब्रेस्टेड बरगंडी सूट',
        tagline:
          'गोल्ड डोम बटन वाला आइवरी पिनस्ट्राइप टू-पीस सूट और गहरा बरगंडी शर्ट।',
      },
      'outfit-17-black-gold-motorsport-capsule': {
        name: 'ब्लैक एवं गोल्ड मोटरस्पोर्ट स्ट्रीटवियर कैप्सूल',
        tagline:
          'गोल्ड क्रेस्ट कढ़ाई वाला ब्लैक हुडेड बॉम्बर जैकेट और एम्ब्रॉयडर्ड कार्गो डेनिम।',
      },
      'outfit-18-monochrome-ombre-resort-set': {
        name: 'मोनोक्रोम ओम्ब्रे रिसॉर्ट शर्ट एवं टेलर्ड सेट',
        tagline:
          'व्हाइट-टू-ऑब्सिडियन ग्रेडिएंट शर्ट, स्लिम ब्लैक प्लीटेड ट्राउज़र और लोफर्स।',
      },
      'outfit-19-coastal-white-linen-capsule': {
        name: 'कोस्टल व्हाइट लिनन एवं सैंड ट्राउज़र कैप्सूल',
        tagline:
          'शुद्ध सफ़ेद लिनन शर्ट, नेचुरल ओटमील लिनन ट्राउज़र और स्वैड क्लॉग्स।',
      },
      'outfit-20-regal-ivory-blazer-gold-chain': {
        name: 'रीगल आइवरी टेलर्ड ब्लेज़र एवं गोल्ड चेन लुक',
        tagline:
          'गोल्ड डोम बटन, शैम्पेन पॉकेट स्क्वेयर और गोल्ड लैपेल चेन के साथ आइवरी ब्लेज़र।',
      },
      'outfit-21-obsidian-brocade-tuxedo-archive-ii': {
        name: 'ऑब्सिडियन ब्रोकेड थ्री-पीस टक्सीडो (आर्काइव II)',
        tagline:
          'उभरे हुए ब्लैक लैपेल और पॉकेट चेन के साथ शाही टक्सीडो की द्वितीय आर्काइव प्लेट।',
      },
      'outfit-22-ivory-pinstripe-blazer-archive-ii': {
        name: 'आइवरी पिनस्ट्राइप ब्लेज़र सेट (आर्काइव II)',
        tagline:
          'ब्लैक टर्टलनेक और टेलर्ड ट्राउज़र के साथ आइवरी पिनस्ट्राइप ब्लेज़र की द्वितीय आर्काइव प्लेट।',
      },
    },
  },
};
