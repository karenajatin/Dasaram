export type CollectionCategory = 'All' | 'Outerwear' | 'Tailoring' | 'Evening' | 'Objects';

export interface CollectionPiece {
  id: string;
  edition: string;
  name: string;
  category: Exclude<CollectionCategory, 'All'>;
  price: string;
  tagline: string;
  span: 'wide' | 'narrow' | 'half';
  fabric: string;
  origin: string;
  hours: string;
  allocation: string;
  silhouetteNotes: string;
  svgVariant: 'overcoat' | 'tuxedo' | 'cape' | 'trouser' | 'gown' | 'vessel';
  imageUrl?: string;
  rankNumber?: number;
}

export interface LookbookPlate {
  id: string;
  plateNumber: string;
  title: string;
  season: string;
  materialNote: string;
  layout: 'tall' | 'wide' | 'square';
  svgMotif?: 'monolith' | 'drape' | 'axis' | 'pleat';
  imageUrl?: string;
  imageSize?: string;
}

export interface MembershipTier {
  id: 'member' | 'inner-circle';
  name: string;
  annualDues: string;
  allocation: string;
  summary: string;
  privileges: string[];
}

export interface PatronQuote {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
}

export const COLLECTION_PIECES: CollectionPiece[] = [
  // === 22 CURATED & RANKED OUTFIT EDITIONS (BEST TO LEAST ATTRACTIVE) ===
  {
    id: 'outfit-01-obsidian-brocade-tuxedo',
    edition: 'No. 01',
    name: 'Obsidian Brocade Three-Piece Imperial Tuxedo',
    category: 'Evening',
    price: '₹54,500',
    tagline:
      'Embossed tonal black jacquard peak lapels paired with a matching brocade waistcoat, jewel tie pin, and silver pocket chain.',
    span: 'wide',
    fabric: 'Super 160s Obsidian Wool & Embossed Silk Jacquard Brocade',
    origin: 'Dasaram Private Couture Archive',
    hours: '48 Hours of hand-finishing',
    allocation: 'Signature Edition · Rank #01',
    silhouetteNotes:
      'Sharp structured single-breasted three-piece evening tuxedo rendered entirely in deep obsidian tones, distinguished by relief-woven botanical brocade lapels and a matching tailored vest.',
    svgVariant: 'tuxedo',
    imageUrl: '/assets/aistudio/c75a79ac88656dbd3ee32c4fa4701ad7_4896f182.jpg',
    rankNumber: 1,
  },
  {
    id: 'outfit-02-silent-dominion-greatcoat',
    edition: 'No. 02',
    name: 'Silent Dominion Noir Greatcoat & Full Suite',
    category: 'Outerwear',
    price: '₹59,500',
    tagline:
      'Floor-sweeping matte black greatcoat lined in deep crimson damask, finished with antique silver shoulder chains and three-piece suiting.',
    span: 'narrow',
    fabric: 'Heavyweight Melton Wool, Crimson Silk Damask & Oxidized Hardware',
    origin: 'Dasaram Private Couture Archive',
    hours: '56 Hours of couture tailoring',
    allocation: 'Signature Edition · Rank #02',
    silhouetteNotes:
      'Commanding ankle-length structured overcoat layered over an embroidered black dress shirt, sharp notched waistcoat with chain clasp, and slim tailored black trousers.',
    svgVariant: 'overcoat',
    imageUrl: '/assets/aistudio/cde049257cf074115725cace0d4e4c38_a97eb9be.jpg',
    rankNumber: 2,
  },
  {
    id: 'outfit-03-crimson-lined-sovereign-overcoat',
    edition: 'No. 03',
    name: 'Crimson-Lined Obsidian Sovereign Overcoat Suite',
    category: 'Outerwear',
    price: '₹56,500',
    tagline:
      'Architectural longline black coat revealing a rich burgundy silk lining, styled over a crimson dress shirt and ruby-chain waistcoat.',
    span: 'narrow',
    fabric: 'Double-Faced Black Cashmere Wool & Burgundy Jacquard Lining',
    origin: 'Dasaram Private Couture Archive',
    hours: '52 Hours of hand-embroidery',
    allocation: 'Limited Release · Rank #03',
    silhouetteNotes:
      'Dramatic floor-length tailored greatcoat edged with fine metallic piping and embroidered cuffs, paired with a sculpted black vest, silver lapel insignia, and pleated trousers.',
    svgVariant: 'overcoat',
    imageUrl: '/assets/aistudio/663f20f8d26bcb6201ceb84ea48afe94_989478b5.jpg',
    rankNumber: 3,
  },
  {
    id: 'outfit-04-imperial-ivory-gold-couture',
    edition: 'No. 04',
    name: 'Imperial Ivory & Sculpted Gold Couture Suit',
    category: 'Evening',
    price: '₹62,000',
    tagline:
      'Pure ivory bespoke evening suit adorned with high-relief three-dimensional metallic gold botanical embroidery along the lapel and chest.',
    span: 'wide',
    fabric: 'Ivory Silk-Wool Barathea & Hand-Sculpted Metallic Gold Bullion',
    origin: 'Dasaram Private Couture Archive',
    hours: '64 Hours of hand bullion work',
    allocation: 'One-of-One Gala Edition · Rank #04',
    silhouetteNotes:
      'Immaculate tailored ivory jacket and matching waistcoat with gold dome buttons, elevated by dramatic sculpted metallic gold filigree cascading asymmetrically across the bodice.',
    svgVariant: 'tuxedo',
    imageUrl: '/assets/aistudio/42ca2b521a5c14f57ceed8c29e1b0033_18d54d20.jpg',
    rankNumber: 4,
  },
  {
    id: 'outfit-05-celestial-obsidian-bandhgala-suit',
    edition: 'No. 05',
    name: 'Celestial Obsidian Embroidered Bandhgala Suit',
    category: 'Evening',
    price: '₹49,500',
    tagline:
      'Full-length midnight starry-weave asymmetric bandhgala suit accented with sculptural silver vine embroidery across collar and trouser.',
    span: 'half',
    fabric: 'Fine Shimmering Midnight Wool-Silk & Hand-Beaded Silver Thread',
    origin: 'Dasaram Private Couture Archive',
    hours: '46 Hours of needlework',
    allocation: 'Limited Release · Rank #05',
    silhouetteNotes:
      'Architectural stand-collar diagonal-wrap jacket tailored cleanly at the waist, paired with slim matching starry obsidian trousers bearing synchronized silver botanical motif embroidery.',
    svgVariant: 'tuxedo',
    imageUrl: '/assets/aistudio/b974c53a33b162b8932cd952850a69e7_a4dc321b.jpg',
    rankNumber: 5,
  },
  {
    id: 'outfit-06-kyoto-ink-draped-suit',
    edition: 'No. 06',
    name: 'Kyoto Ink-Embroidered Asymmetric Draped Suit',
    category: 'Evening',
    price: '₹51,500',
    tagline:
      'Avant-garde ivory stand-collar architectural suit featuring knife-pleated lapel paneling, ink-brush bamboo embroidery, and espresso silk drape.',
    span: 'half',
    fabric: 'Structured Ivory Wool Crepe, Espresso Silk Chiffon & Ink Embroidery',
    origin: 'Dasaram Private Couture Archive',
    hours: '50 Hours of draping & pleating',
    allocation: 'Limited Release · Rank #06',
    silhouetteNotes:
      'Asymmetric belted ivory blazer with micro-pleated chest geometry and sweeping espresso drape falling cleanly over wide-leg tailored trousers accented with botanical ink artwork.',
    svgVariant: 'cape',
    imageUrl: '/assets/aistudio/e68cc6df8d34ccb7fcd4d041f8aee095_8f2b9d3b.jpg',
    rankNumber: 6,
  },
  {
    id: 'outfit-07-royal-burgundy-pearl-shawl-jacket',
    edition: 'No. 07',
    name: 'Royal Burgundy Pearl-Embroidered Shawl Jacket',
    category: 'Evening',
    price: '₹46,500',
    tagline:
      'Double-breasted deep burgundy gala dinner jacket crowned with a plush ivory shawl collar and ornate pearl-and-crystal lapel beadwork.',
    span: 'wide',
    fabric: 'Deep Wine Italian Wool, Ivory Plush Collar & Hand-Sewn Pearls',
    origin: 'Dasaram Private Couture Archive',
    hours: '44 Hours of hand-beading',
    allocation: 'Limited Release · Rank #07',
    silhouetteNotes:
      'Sculpted double-breasted cutaway evening jacket finished with silver-and-pearl botanical embellishments framing the white shawl lapel and matching embroidered cuffs.',
    svgVariant: 'tuxedo',
    imageUrl: '/assets/aistudio/3a5ab1db902dc9bd2e01dfde7b8f45a3_4c4c6844.jpg',
    rankNumber: 7,
  },
  {
    id: 'outfit-08-burgundy-sovereign-capesuit',
    edition: 'No. 08',
    name: 'Burgundy Sovereign Capesuit & Three-Piece Set',
    category: 'Evening',
    price: '₹55,000',
    tagline:
      'Regal deep wine three-piece suit framed by black baroque-embroidered peak lapels and a dramatic floor-length matching opera cape.',
    span: 'narrow',
    fabric: 'Brushed Wine Flannel Wool & Black Embroidered Satin Lapels',
    origin: 'Dasaram Private Couture Archive',
    hours: '50 Hours of ceremonial tailoring',
    allocation: 'Limited Release · Rank #08',
    silhouetteNotes:
      'Full three-piece crimson-burgundy tailored suit worn with a black silk shirt, matching burgundy tie, leather gloves, and a flowing shoulder-draped ceremonial cloak.',
    svgVariant: 'cape',
    imageUrl: '/assets/aistudio/c1ce3eab5e998e067264e909525e9f30_81941bf4.jpg',
    rankNumber: 8,
  },
  {
    id: 'outfit-09-nocturne-starlight-bandhgala-jacket',
    edition: 'No. 09',
    name: 'Nocturne Starlight Asymmetric Bandhgala Jacket',
    category: 'Evening',
    price: '₹36,500',
    tagline:
      'Close-tailored midnight wool-silk mandarin-collar wrap jacket illuminated by micro-shimmer weave and a diagonal sculpted silver brooch.',
    span: 'narrow',
    fabric: 'Starlight Fleck Black Wool-Silk & Satin Cuff Trim',
    origin: 'Dasaram Private Couture Archive',
    hours: '34 Hours of tailoring',
    allocation: 'Limited Release · Rank #09',
    silhouetteNotes:
      'Clean concealed-placket asymmetric bandhgala silhouette featuring satin-piped cuffs and a striking sculptural metallic branch ornament tracing the diagonal front closure.',
    svgVariant: 'tuxedo',
    imageUrl: '/assets/aistudio/a6ed651213859e5e225224d8c696c403_39150a87.jpg',
    rankNumber: 9,
  },
  {
    id: 'outfit-10-emerald-pinstripe-evening-suit',
    edition: 'No. 10',
    name: 'Emerald Pinstripe Double-Breasted Evening Suit',
    category: 'Tailoring',
    price: '₹38,000',
    tagline:
      'Forest-emerald chalk-stripe double-breasted blazer with polished gold buttons paired with razor-creased black flared trousers.',
    span: 'wide',
    fabric: 'Super 150s Emerald Pinstripe Worsted Wool & Gold Brass Buttons',
    origin: 'Dasaram Private Couture Archive',
    hours: '36 Hours of canvas construction',
    allocation: 'Limited Release · Rank #10',
    silhouetteNotes:
      'Six-button peak-lapel double-breasted emerald blazer cut with strong structured shoulders and balanced against elongated high-waisted black bootcut-flare trousers.',
    svgVariant: 'tuxedo',
    imageUrl: '/assets/aistudio/06c2726cd0cc8dbdc3ebd4d178ba1ef8_46aad1d1.jpg',
    rankNumber: 10,
  },
  {
    id: 'outfit-11-noir-pinstripe-ivory-flare-suit',
    edition: 'No. 11',
    name: 'Noir Pinstripe Double-Breasted & Ivory Flare Suit',
    category: 'Tailoring',
    price: '₹34,500',
    tagline:
      'Classic black pinstripe six-button blazer finished with burnished gold hardware over dramatic tailored ivory wide-flare trousers.',
    span: 'half',
    fabric: 'Chalk-Stripe Black Worsted Wool & Heavyweight Ivory Gabardine',
    origin: 'Dasaram Private Couture Archive',
    hours: '34 Hours of tailoring',
    allocation: 'Limited Release · Rank #11',
    silhouetteNotes:
      'High-contrast sartorial pairing uniting a crisp double-breasted black pinstripe jacket and open white shirt with sweeping architectural ivory flared trousers.',
    svgVariant: 'tuxedo',
    imageUrl: '/assets/aistudio/9bb3325c7d267c001d4da658e7b20633_a85aca9b.jpg',
    rankNumber: 11,
  },
  {
    id: 'outfit-12-charcoal-wool-winter-ensemble',
    edition: 'No. 12',
    name: 'Charcoal Wool Overcoat & Winter Salon Ensemble',
    category: 'Outerwear',
    price: '₹41,500',
    tagline:
      'Structured charcoal melton wool overcoat layered over ribbed black knitwear, patterned jacquard scarf, crown lapel chain, and Chelsea boots.',
    span: 'half',
    fabric: 'Brushed Charcoal Virgin Wool, Merino Knit & Calfskin Leather',
    origin: 'Dasaram Private Couture Archive',
    hours: '32 Hours of construction',
    allocation: 'Seasonal Winter Capsule · Rank #12',
    silhouetteNotes:
      'Cohesive cold-weather luxury silhouette combining a notched-lapel charcoal tailored overcoat with tonal black trousers, leather gloves, and polished black boots.',
    svgVariant: 'overcoat',
    imageUrl: '/assets/aistudio/6290552fb535cd90e914a059600c2c6f_d89ec8cb.jpg',
    rankNumber: 12,
  },
  {
    id: 'outfit-13-ivory-pinstripe-blazer-set',
    edition: 'No. 13',
    name: 'Ivory Pinstripe Double-Breasted Blazer Set',
    category: 'Tailoring',
    price: '₹31,500',
    tagline:
      'Off-white fine-stripe double-breasted peak-lapel blazer worn over a matte black mock turtleneck and crisp tailored black trousers.',
    span: 'wide',
    fabric: 'Ivory Pinstripe Tropical Wool & Fine Merino Turtleneck',
    origin: 'Dasaram Private Couture Archive',
    hours: '28 Hours of tailoring',
    allocation: 'Limited Release · Rank #13',
    silhouetteNotes:
      'Effortless monochrome elegance anchored by a structured ivory chalk-stripe blazer with dark horn buttons, slim black wool trousers, leather belt, and sleek dress boots.',
    svgVariant: 'tuxedo',
    imageUrl: '/assets/aistudio/eede3c4c65e822cb004ce0a8e9f16122_0b32ece4.jpg',
    rankNumber: 13,
  },
  {
    id: 'outfit-14-obsidian-leather-blouson-ensemble',
    edition: 'No. 14',
    name: 'Obsidian Leather Blouson & Wide-Leg Ensemble',
    category: 'Outerwear',
    price: '₹28,500',
    tagline:
      'Supple matte black full-zip leather collared blouson styled over a crisp white tee, relaxed pleated black trousers, and penny loafers.',
    span: 'narrow',
    fabric: 'Full-Grain Black Lambskin Leather & Pleated Wool-Blend Trousers',
    origin: 'Dasaram Private Couture Archive',
    hours: '24 Hours of leathercraft',
    allocation: 'Modern Capsule · Rank #14',
    silhouetteNotes:
      'Minimalist contemporary quiet-luxury uniform balancing a sleek zip-front black leather jacket against fluid high-waisted wide-leg trousers and structured leather accessories.',
    svgVariant: 'overcoat',
    imageUrl: '/assets/aistudio/5866cb40ef63b80a1e06118ab2e1987f_c426375e.jpg',
    rankNumber: 14,
  },
  {
    id: 'outfit-15-camel-safari-jacket-flare-set',
    edition: 'No. 15',
    name: 'Camel Safari-Tailored Jacket & Black Flare Set',
    category: 'Tailoring',
    price: '₹27,500',
    tagline:
      'Warm camel structured utility-pocket blazer with black button and zip accents paired over a black turtleneck and flared black trousers.',
    span: 'narrow',
    fabric: 'Structured Camel Twill Wool & High-Twist Black Crepe',
    origin: 'Dasaram Private Couture Archive',
    hours: '26 Hours of tailoring',
    allocation: 'Limited Release · Rank #15',
    silhouetteNotes:
      'Sharp waist-suppressed tan tailored jacket featuring chest flap pockets with contrast black piping, cleanly grounded by elongated wide-hem black trousers.',
    svgVariant: 'tuxedo',
    imageUrl: '/assets/aistudio/dc04d8c0a6f18db4677d2ae940b1085a_264e8c16.jpg',
    rankNumber: 15,
  },
  {
    id: 'outfit-16-ivory-pinstripe-burgundy-suit',
    edition: 'No. 16',
    name: 'Ivory Pinstripe Double-Breasted Burgundy Suit',
    category: 'Tailoring',
    price: '₹29,500',
    tagline:
      'Full ivory pinstripe double-breasted two-piece suit with gold dome buttons and ticket pocket, contrasted by a deep burgundy shirt.',
    span: 'wide',
    fabric: 'Ivory Pinstripe Suiting Wool & Wine Silk-Blend Dress Shirt',
    origin: 'Dasaram Private Couture Archive',
    hours: '30 Hours of tailoring',
    allocation: 'Limited Release · Rank #16',
    silhouetteNotes:
      'Classic Italian-inspired double-breasted ivory pinstripe jacket and matching trousers featuring a crisp flap ticket pocket and bold open-collar burgundy shirting.',
    svgVariant: 'tuxedo',
    imageUrl: '/assets/aistudio/afd89ad32df8d128ee5e491525136521_5d1ff8c1.jpg',
    rankNumber: 16,
  },
  {
    id: 'outfit-17-black-gold-motorsport-capsule',
    edition: 'No. 17',
    name: 'Black & Gold Motorsport Streetwear Capsule',
    category: 'Outerwear',
    price: '₹24,500',
    tagline:
      'Statement black hooded motorsport bomber with gold crest embroidery, relaxed embroidered black cargo denim, and high-top sneakers.',
    span: 'half',
    fabric: 'Technical Matte Nylon Twill, Heavyweight Raw Black Denim & Gold Thread',
    origin: 'Dasaram Street-Luxury Edit',
    hours: '18 Hours of embroidery & assembly',
    allocation: 'Collector Capsule · Rank #17',
    silhouetteNotes:
      'Bold luxury streetwear full look combining a zip-front embroidered black-and-gold racing jacket with wide utility denim and coordinated black-and-gold footwear and hardware.',
    svgVariant: 'overcoat',
    imageUrl: '/assets/aistudio/bc4e9db13e662d16ffc93a35bab4b0aa_c525f49c.jpg',
    rankNumber: 17,
  },
  {
    id: 'outfit-18-monochrome-ombre-resort-set',
    edition: 'No. 18',
    name: 'Monochrome Ombre Resort Shirt & Tailored Set',
    category: 'Tailoring',
    price: '₹11,900',
    tagline:
      'Crisp white-to-obsidian gradient short-sleeve overshirt layered over a white crewneck tee with slim black pleated trousers and loafers.',
    span: 'half',
    fabric: 'Smooth Cotton-Silk Poplin & Lightweight Tailored Wool-Blend',
    origin: 'Dasaram Smart-Casual Edit',
    hours: '12 Hours of finish work',
    allocation: 'Seasonal Release · Rank #18',
    silhouetteNotes:
      'Clean monochrome evening-resort look featuring cuffed ombre shirting paired with double-button waistband black dress trousers and chunky horsebit patent loafers.',
    svgVariant: 'trouser',
    imageUrl: '/assets/aistudio/d57fae01a9da6faf7ca2268289db07ce_bb900e7e.jpg',
    rankNumber: 18,
  },
  {
    id: 'outfit-19-coastal-white-linen-capsule',
    edition: 'No. 19',
    name: 'Coastal White Linen & Sand Trouser Capsule',
    category: 'Tailoring',
    price: '₹9,500',
    tagline:
      'Relaxed pure white button-down linen shirt paired with natural oatmeal drawstring linen trousers, suede clogs, and dark sunglasses.',
    span: 'wide',
    fabric: '100% Breathable European Linen & Brushed Taupe Suede',
    origin: 'Dasaram Resort Capsule',
    hours: '10 Hours of garment finishing',
    allocation: 'Daytime Resort Edit · Rank #19',
    silhouetteNotes:
      'Effortless warm-weather capsule centered on airy white linen shirting and straight-leg sand drawstring trousers tailored for understated daytime leisure.',
    svgVariant: 'trouser',
    imageUrl: '/assets/aistudio/56461f28a754828692afeaefa6adef13_1be8d211.jpg',
    rankNumber: 19,
  },
  {
    id: 'outfit-20-regal-ivory-blazer-gold-chain',
    edition: 'No. 20',
    name: 'Regal Ivory Tailored Blazer & Gold Chain Look',
    category: 'Evening',
    price: '₹21,500',
    tagline:
      'Crisp ivory single-breasted two-button notch-lapel blazer accented with gold dome buttons, champagne pocket square, and gold lapel chain.',
    span: 'narrow',
    fabric: 'Structured Ivory Wool-Silk Blend & Brushed Gold Hardware',
    origin: 'Dasaram Editorial Concept',
    hours: '22 Hours of tailoring',
    allocation: 'Editorial Concept · Rank #20',
    silhouetteNotes:
      'Concept portrait highlighting a clean two-button ivory formal blazer finished with gold lapel chain hardware (note: stylized lion editorial illustration).',
    svgVariant: 'tuxedo',
    imageUrl: '/assets/aistudio/cab330adac3980b64d80cc87b3b9d8e7_31be88d0.jpg',
    rankNumber: 20,
  },
  {
    id: 'outfit-21-obsidian-brocade-tuxedo-archive-ii',
    edition: 'No. 21',
    name: 'Obsidian Brocade Three-Piece Tuxedo (Archive II)',
    category: 'Evening',
    price: '₹54,500',
    tagline:
      'Second uploaded archive plate of the Obsidian Brocade Three-Piece Imperial Tuxedo with embossed black lapels and pocket chain.',
    span: 'half',
    fabric: 'Super 160s Obsidian Wool & Embossed Silk Jacquard Brocade',
    origin: 'Dasaram Private Couture Archive',
    hours: '48 Hours of hand-finishing',
    allocation: 'Archive Plate II · Rank #21',
    silhouetteNotes:
      'Duplicate image file matching Rank #01 retained intact so all 22 submitted outfit photos remain listed accurately with zero missing items.',
    svgVariant: 'tuxedo',
    imageUrl: '/assets/aistudio/c75a79ac88656dbd3ee32c4fa4701ad7__1__4896f182.jpg',
    rankNumber: 21,
  },
  {
    id: 'outfit-22-ivory-pinstripe-blazer-archive-ii',
    edition: 'No. 22',
    name: 'Ivory Pinstripe Double-Breasted Blazer Set (Archive II)',
    category: 'Tailoring',
    price: '₹31,500',
    tagline:
      'Second uploaded archive plate of the Ivory Pinstripe Double-Breasted Blazer paired with a black mock turtleneck and tailored trousers.',
    span: 'half',
    fabric: 'Ivory Pinstripe Tropical Wool & Fine Merino Turtleneck',
    origin: 'Dasaram Private Couture Archive',
    hours: '28 Hours of tailoring',
    allocation: 'Archive Plate II · Rank #22',
    silhouetteNotes:
      'Duplicate image file matching Rank #13 retained intact so all 22 submitted outfit photos remain listed accurately with zero missing items.',
    svgVariant: 'tuxedo',
    imageUrl: '/assets/aistudio/eede3c4c65e822cb004ce0a8e9f16122__1__0b32ece4.jpg',
    rankNumber: 22,
  },
];

export const INITIAL_LOOKBOOK_PLATES: LookbookPlate[] = [
  {
    id: 'plate-01',
    plateNumber: 'Plate I',
    title: 'Shadow Over Architecture',
    season: 'Edition IV · Autumn / Winter',
    materialNote: '680g Double-Faced Cashmere · Matte Horn',
    layout: 'tall',
    svgMotif: 'monolith',
  },
  {
    id: 'plate-02',
    plateNumber: 'Plate II',
    title: 'Study in Bias & Stillness',
    season: 'Edition IV · Evening Archive',
    materialNote: '4-Ply Mulberry Silk Faille · Brushed Gold Weight',
    layout: 'wide',
    svgMotif: 'drape',
  },
  {
    id: 'plate-03',
    plateNumber: 'Plate III',
    title: 'The Vertical Axis',
    season: 'Edition IV · Milan Salon',
    materialNote: 'Super 180s Barathea · Horsehair Canvas',
    layout: 'square',
    svgMotif: 'axis',
  },
  {
    id: 'plate-04',
    plateNumber: 'Plate IV',
    title: 'Folded Geometry',
    season: 'Edition IV · Kyoto Loom Study',
    materialNote: 'High-Twist Merino Crepe · Champagne Brass',
    layout: 'square',
    svgMotif: 'pleat',
  },
];

export const MEMBERSHIP_TIERS: MembershipTier[] = [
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
  },
];

export const PATRON_QUOTES: PatronQuote[] = [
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
];
