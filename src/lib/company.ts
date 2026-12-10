import type { SocialLink } from '@/types';

/**
 * Single source of truth for company details shown across the site.
 * Source: "Jabnet Company.pdf" (registered name updated to JABNET NIGERIA FRONTIER LTD).
 */
export const COMPANY = {
  name: 'JABNET NIGERIA FRONTIER LTD',
  shortName: 'JABNET',
  tagline: 'Electrical & Mechanical Engineering',
  address: {
    street: '74, Ijoko Road',
    city: 'Sango Ota',
    state: 'Ogun State',
    country: 'Nigeria',
  },
  contactPerson: 'Adewale Tunde',
  email: 'jabnetnigent@gmail.com',
  phones: ['08023722940', '09067397518'] as const,
  /** Number used for WhatsApp chats/enquiries. */
  whatsapp: '08023722940',
} as const;

export const FULL_ADDRESS = `${COMPANY.address.street}, ${COMPANY.address.city}, ${COMPANY.address.state}, ${COMPANY.address.country}`;

export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(FULL_ADDRESS)}`;

export const SOCIAL_LINKS: readonly SocialLink[] = [
  { platform: 'facebook', label: 'Facebook', url: import.meta.env.VITE_FACEBOOK_URL || '#' },
  { platform: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/jabnet_power/' },
  {
    platform: 'tiktok',
    label: 'TikTok',
    url: 'https://www.tiktok.com/@jabnetnigeria?_r=1&_t=ZS-9C6zIrNSgUs',
  },
];
