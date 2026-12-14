import heroVaultImage from '../assets/images/hero_sovereign_maison_1796752339580.jpg';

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
  heroUrl: heroVaultImage,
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
