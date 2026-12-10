import heroVaultImage from '../assets/images/hero_sovereign_maison_1796752339580.jpg';

export type AmbienceMode = 'imperial' | 'sapphire' | 'crimson';

export interface ClientWebsite {
  id: string;
  index: string;
  name: string;
  domain: string;
  url: string;
  category: string;
  summary: string;
}

export const BRAND_NAME = 'Dasaram for Business';

export const MAISON_ARTWORK = {
  heroUrl: heroVaultImage,
  heroAlt:
    'Monumental dark architectural vault with brushed gold and polished silver curves illuminated by sapphire blue and ruby crimson reflections',
};

export const AMBIENCE_MODES: { id: AmbienceMode; label: string; tone: string }[] = [
  {
    id: 'imperial',
    label: 'Imperial Spectrum',
    tone: 'Gold · Silver · Sapphire · Crimson',
  },
  {
    id: 'sapphire',
    label: 'Royal Sapphire',
    tone: 'Sapphire Blue · Platinum Silver · Gold',
  },
  {
    id: 'crimson',
    label: 'Velvet Crimson',
    tone: 'Ruby Crimson · 24K Gold · Silver',
  },
];

export const CLIENT_WEBSITES: ClientWebsite[] = [
  {
    id: 'viking-divine',
    index: '01',
    name: 'Viking Divine',
    domain: 'vikingdivine.publicvm.com',
    url: 'https://vikingdivine.publicvm.com',
    category: 'Live Public Website',
    summary:
      'Custom public website crafted and launched by Dasaram for Business—built for strong online presence, effortless browsing, and real customer reach.',
  },
];
