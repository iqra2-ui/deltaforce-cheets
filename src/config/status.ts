import { PRODUCT_BASE } from './site';

export type ProductStatusLabel = 'Online' | 'Updating' | 'Offline';
export interface StatusProduct {
  name: string;
  href: string;
  label: ProductStatusLabel;
  note: string;
}

/** Source of truth for the /status/ board and homepage live-status label. */
export const STATUS_PRODUCTS: StatusProduct[] = [
  {
    name: 'Elite (Lite / Pro / Elite)',
    href: `${PRODUCT_BASE}elite/`,
    label: 'Online',
    note: 'ESP, soft aim, loot ESP and map overlay for Warfare and Operations.',
  },
  {
    name: 'HWID Spoofer',
    href: `${PRODUCT_BASE}hwid-spoofer/`,
    label: 'Online',
    note: 'Hardware ID rotation after Anti-Cheat Expert (ACE) flags.',
  },
  {
    name: 'UGC',
    href: `${PRODUCT_BASE}ugc/`,
    label: 'Online',
    note: 'Steam hold and ban appeal workflows.',
  },
  {
    name: 'Skin unlock',
    href: `${PRODUCT_BASE}skin-changer/`,
    label: 'Online',
    note: 'Local cosmetic unlock on your client.',
  },
  {
    name: 'Cloud DMA',
    href: `${PRODUCT_BASE}cloud-dma/`,
    label: 'Online',
    note: 'Cloud DMA loader for the cheat stack (no local DMA card).',
  },
];

export function overallStatusLabel(): ProductStatusLabel {
  if (STATUS_PRODUCTS.some((p) => p.label === 'Offline')) return 'Offline';
  if (STATUS_PRODUCTS.some((p) => p.label === 'Updating')) return 'Updating';
  return 'Online';
}
