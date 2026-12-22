export type AmbienceMode = 'imperial' | 'sapphire' | 'crimson';

export interface ClientWebsite {
  id: string;
  name: string;
  domain: string;
  url: string;
}

export const BRAND_NAME = 'Dasaram for Business';
export const SUPPORT_EMAIL = 'karenajatin425@gmail.com';

export const MAISON_ARTWORK = {
  heroUrl: './hero-bg.webp',
  heroMobileUrl: './hero-bg-mobile.webp',
  heroFallbackUrl: './hero-bg.jpg',
  heroAlt:
    'Monumental dark architectural vault with brushed gold and polished silver arches illuminated by sapphire blue and ruby crimson reflections',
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
