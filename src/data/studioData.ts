import heroVaultImage from '../assets/images/hero_sovereign_maison_1796752339580.jpg';
import prismSignetImage from '../assets/images/signature_prism_atelier_1796752309481.jpg';

export type AmbienceMode = 'imperial' | 'sapphire' | 'crimson';

export interface ClientWebsite {
  id: string;
  name: string;
  domain: string;
  url: string;
}

export interface ShowcaseCardSlot {
  id: string;
  index: string;
  title: string;
  accent: 'sapphire' | 'gold' | 'silver' | 'crimson';
}

export const BRAND_NAME = 'Dasaram for Business';

export const MAISON_ARTWORK = {
  heroUrl: heroVaultImage,
  heroAlt:
    'Monumental dark architectural vault with brushed gold and polished silver arches illuminated by sapphire blue and ruby crimson reflections',
};

export const SIGNATURE_VISUAL = {
  imageUrl: prismSignetImage,
  imageAlt:
    'Brushed gold signet with imperial sapphire beside polished silver signet with crimson ruby on dark slate',
};

export const AMBIENCE_MODES: { id: AmbienceMode; label: string }[] = [
  { id: 'imperial', label: 'Imperial' },
  { id: 'sapphire', label: 'Sapphire' },
  { id: 'crimson', label: 'Crimson' },
];

export const CLIENT_WEBSITES: ClientWebsite[] = [
  {
    id: 'viking-divine',
    name: 'Viking Divine',
    domain: 'vikingdivine.publicvm.com',
    url: 'https://vikingdivine.publicvm.com',
  },
];

export const SHOWCASE_SLOTS: ShowcaseCardSlot[] = [
  { id: 'slot-01', index: '01', title: 'Slot 01', accent: 'sapphire' },
  { id: 'slot-02', index: '02', title: 'Slot 02', accent: 'gold' },
  { id: 'slot-03', index: '03', title: 'Slot 03', accent: 'silver' },
  { id: 'slot-04', index: '04', title: 'Slot 04', accent: 'crimson' },
  { id: 'slot-05', index: '05', title: 'Slot 05', accent: 'gold' },
  { id: 'slot-06', index: '06', title: 'Slot 06', accent: 'sapphire' },
  { id: 'slot-07', index: '07', title: 'Slot 07', accent: 'crimson' },
  { id: 'slot-08', index: '08', title: 'Slot 08', accent: 'silver' },
];
