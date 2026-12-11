/** Checkout destinations keyed by internal product id (Zadeyo affiliate go links). */
export const CHECKOUT_URLS = {
  /** Main Delta Force cheat suite (Elite CTAs) — canonical Zadeyo slug */
  deltaforce: 'https://zadeyo.com/go/QRH?to=%2Fproducts%2Fdelta-force-cheats',
  /** HWID Spoofer */
  hwidSpoofer: 'https://zadeyo.com/go/QRH?to=%2Fproducts%2Fhwid-spoofer',
  /** Cloud DMA */
  cloudDma: 'https://zadeyo.com/go/QRH?to=%2Fproducts%2Fcloud-dma',
  /** AWS / cloud slot */
  cloud: 'https://zadeyo.com/go/QRH?to=%2Fproducts%2Faws',
  /** UGC / account recovery */
  ugc: 'https://zadeyo.com/go/QRH?to=%2Fproducts%2Fugc',
  /** Skin unlock — canonical Zadeyo slug */
  skinChanger: 'https://zadeyo.com/go/QRH?to=%2Fproducts%2Fskin-changer-cheats',
};

/** Checkout paths → external product URLs (Node serve, CF _redirects, Astro middleware). */
export const CHECKOUT_PATH_REDIRECTS = new Map([
  ['/go/deltaforce', CHECKOUT_URLS.deltaforce],
  ['/go/deltaforce/', CHECKOUT_URLS.deltaforce],
  ['/go/hwid-spoofer', CHECKOUT_URLS.hwidSpoofer],
  ['/go/hwid-spoofer/', CHECKOUT_URLS.hwidSpoofer],
  ['/go/external-loader', CHECKOUT_URLS.cloudDma],
  ['/go/external-loader/', CHECKOUT_URLS.cloudDma],
  ['/go/cloud-dma', CHECKOUT_URLS.cloudDma],
  ['/go/cloud-dma/', CHECKOUT_URLS.cloudDma],
  ['/go/cloud', CHECKOUT_URLS.cloud],
  ['/go/cloud/', CHECKOUT_URLS.cloud],
  ['/go/aws', CHECKOUT_URLS.cloud],
  ['/go/aws/', CHECKOUT_URLS.cloud],
  ['/go/ugc', CHECKOUT_URLS.ugc],
  ['/go/ugc/', CHECKOUT_URLS.ugc],
  ['/go/skin-changer', CHECKOUT_URLS.skinChanger],
  ['/go/skin-changer/', CHECKOUT_URLS.skinChanger],
]);

export function resolveCheckoutPathRedirect(pathname) {
  const direct = CHECKOUT_PATH_REDIRECTS.get(pathname);
  if (direct) return direct;

  if (pathname !== '/' && !pathname.endsWith('/')) {
    return CHECKOUT_PATH_REDIRECTS.get(`${pathname}/`) ?? null;
  }

  return null;
}
