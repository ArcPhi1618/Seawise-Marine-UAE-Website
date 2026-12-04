// Page IDs are public URL fragments. Keep existing IDs stable.
export const PAGE_IDS = [
  'home',
  'about',
  'ship-management',
  'maritime-trading',
  'marine-services',
  'contact',
] as const;
export type CanonicalPageId = (typeof PAGE_IDS)[number];
// This legacy link targets a section on About, not a separate page.
export type PageId = CanonicalPageId | 'why-seawise';

export const SERVICE_NAVIGATION = [
  {
    id: 'ship-management',
    label: 'Ship Management',
    description: 'Technical, safety, crew & maintenance solutions',
  },
  {
    id: 'maritime-trading',
    label: 'Maritime Trading',
    description: 'Marine equipment, machinery components & spares',
  },
  {
    id: 'marine-services',
    label: 'Marine Services',
    description: 'Consultancy, surveys, condition audits & port support',
  },
] as const satisfies readonly { id: PageId; label: string; description: string }[];
export const COMPANY_NAVIGATION = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'why-seawise', label: 'Why Seawise Marine' },
  { id: 'contact', label: 'Contact' },
] as const satisfies readonly { id: PageId; label: string }[];

export const SERVICE_PAGE_IDS: readonly PageId[] = SERVICE_NAVIGATION.map((item) => item.id);
