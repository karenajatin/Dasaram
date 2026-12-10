import prismSignetImage from '../assets/images/signature_prism_atelier_1796752309481.jpg';

export type AmbienceMode = 'imperial' | 'sapphire' | 'crimson';

export interface ClientWebsite {
  id: string;
  name: string;
  domain: string;
  url: string;
}

export const BRAND_NAME = 'Dasaram for Business';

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
