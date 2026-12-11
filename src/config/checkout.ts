import { CHECKOUT_URLS } from './checkout-redirects.mjs';

/** Affiliate checkout destinations. */
export const CHECKOUT = CHECKOUT_URLS;

export type CheckoutProduct = keyof typeof CHECKOUT;

/** URL slug for /go/[slug]/ checkout redirect pages. */
export const CHECKOUT_SLUGS: Record<CheckoutProduct, string> = {
  deltaforce: 'deltaforce',
  hwidSpoofer: 'hwid-spoofer',
  cloudDma: 'cloud-dma',
  cloud: 'cloud',
  ugc: 'ugc',
  skinChanger: 'skin-changer',
};

export const CHECKOUT_SLUG_TO_PRODUCT = Object.fromEntries(
  Object.entries(CHECKOUT_SLUGS).map(([product, slug]) => [slug, product as CheckoutProduct]),
) as Record<string, CheckoutProduct>;

/** On-site /go/* path for visible “Get access” / buy CTAs (302 to affiliate via middleware). */
export function checkoutPath(product: CheckoutProduct = 'deltaforce'): string {
  return `/go/${CHECKOUT_SLUGS[product]}/`;
}

/** Alias , same as checkoutPath (kept for call sites that want the redirect name). */
export function checkoutRedirectPath(product: CheckoutProduct = 'deltaforce'): string {
  return checkoutPath(product);
}

/** External affiliate URL (302 target for /go/*). */
export function checkoutExternalUrl(product: CheckoutProduct = 'deltaforce'): string {
  return CHECKOUT[product];
}

/** Default product checkout hop (on-site /go/deltaforce/). */
export const PRIMARY_CHECKOUT_PATH = checkoutPath('deltaforce');

/** Map internal product slugs to on-site checkout hops. */
export function checkoutForSlug(slug: string): string {
  switch (slug) {
    case 'unlock-all':
    case 'skin-changer':
      return checkoutPath('skinChanger');
    case 'hwid-spoofer':
      return checkoutPath('hwidSpoofer');
    case 'cloud-dma':
    case 'dma':
    case 'external-loader':
      return checkoutPath('cloudDma');
    case 'cloud':
    case 'aws':
      return checkoutPath('cloud');
    case 'ugc':
    case 'account-recovery':
    case 'game-accounts':
      return checkoutPath('ugc');
    case 'lite':
    case 'pro':
    case 'elite':
    default:
      return checkoutPath('deltaforce');
  }
}

/** Resolve blog CTA or legacy href values to on-site /go/* hops (never expose affiliate host in HTML). */
export function resolveCheckoutHref(href: string): string {
  const normalized = href.startsWith('/') ? href : `/${href}`;
  const goMatch = normalized.match(/^\/go\/([^/]+)\/?$/);
  if (goMatch) {
    const slug = goMatch[1];
    if (slug === 'aws') return checkoutPath('cloud');
    const product = CHECKOUT_SLUG_TO_PRODUCT[slug];
    if (product) return checkoutPath(product);
  }

  if (!href.startsWith('http')) {
    return normalized;
  }

  for (const [product, url] of Object.entries(CHECKOUT) as [CheckoutProduct, string][]) {
    if (href === url || href.startsWith(`${url}&`) || href.startsWith(`${url}?`)) {
      return checkoutPath(product);
    }
  }

  if (
    href.includes('%2Fhwid-spoofer') ||
    href.includes('/hwid-spoofer') ||
    href.includes('%2Fproducts%2Fhwid-spoofer')
  ) {
    return checkoutPath('hwidSpoofer');
  }
  if (
    href.includes('%2Fskin-changer-cheats') ||
    href.includes('/skin-changer-cheats') ||
    href.includes('%2Fproducts%2Fskin-changer')
  ) {
    return checkoutPath('skinChanger');
  }
  if (
    href.includes('%2Fgame-accounts') ||
    href.includes('/game-accounts') ||
    href.includes('%2Fproducts%2Fugc')
  ) {
    return checkoutPath('ugc');
  }
  if (
    href.includes('%2Fcloud-dma') ||
    href.includes('/cloud-dma') ||
    href.includes('%2Fexternal-loader') ||
    href.includes('/external-loader')
  ) {
    return checkoutPath('cloudDma');
  }
  if (href.includes('%2Faws') || href.includes('/aws')) {
    return checkoutPath('cloud');
  }
  if (
    href.includes('%2Fdeltaforce-cheatss') ||
    href.includes('/deltaforce-cheatss') ||
    href.includes('%2Fproducts%2Fdelta-force-cheats') ||
    href.includes('%2Fproducts%2Fdelta-force') ||
    href.includes('%2Fproducts%2Fdeltaforce') ||
    href.includes('/products/delta-force-cheats') ||
    href.includes('/products/delta-force')
  ) {
    return checkoutPath('deltaforce');
  }

  return href;
}
