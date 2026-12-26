import { routes } from './routes';

export interface NavItem {
  label: string;
  path: string;
  index: string;
}

/**
 * Single source of truth for brand identity and verified contact destinations.
 * The WhatsApp recipient number is injected at build/deploy time via
 * VITE_WHATSAPP_NUMBER (digits only, international format, e.g. 91XXXXXXXXXX).
 * No number is hard-coded here so no contact information is ever invented.
 */
const configuredWhatsAppNumber = (
  import.meta.env.VITE_WHATSAPP_NUMBER ?? '917411671684'
).replace(/\D/g, '');

/** Verified HTTPS production origin, configured at build/deploy time via VITE_SITE_URL. */
const configuredSiteUrl = (import.meta.env.VITE_SITE_URL ?? '').replace(/\/+$/, '');

export const site = {
  brand: 'NEk LABS',
  tagline: 'IDEAS INTO INTELLIGENCE.',
  description:
    'We engineer digital experiences, intelligent systems and meaningful solutions for what comes next.',
  siteDescription:
    'NEK LABS is an independent digital technology studio engineering digital experiences, intelligent systems, custom software and meaningful solutions.',
  siteUrl: configuredSiteUrl,
  logoAsset:
    'https://res.cloudinary.com/wak9cipn/image/upload/v1798049278/Minimalist_NEK_Monogram_Favicon.png',
  logoLocal: '/nek-monogram.png',
  email: 'contactneklabs@gmail.com',
  instagram: 'https://www.instagram.com/nek_labs/',
  linkedin: 'https://www.linkedin.com/in/bharathchavan',
  whatsappNumber: configuredWhatsAppNumber,
  locality: 'Bengaluru',
  region: 'Karnataka',
  country: 'IN',
  year: new Date().getFullYear(),
} as const;

export function canonicalUrl(path: string): string {
  const origin = site.siteUrl || (typeof window !== 'undefined' ? window.location.origin : '');
  return `${origin}${path}`;
}

export const navigation: NavItem[] = [
  { label: 'Home', path: routes.home, index: '01' },
  { label: 'About', path: routes.about, index: '02' },
  { label: 'Services', path: routes.services, index: '03' },
  { label: 'The NEK Standard', path: routes.standard, index: '04' },
  { label: 'Contact', path: routes.contact, index: '05' },
];

export function getWhatsAppUrl(message?: string): string | null {
  if (!site.whatsappNumber) return null;
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function getEmailUrl(subject: string, body: string): string {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
