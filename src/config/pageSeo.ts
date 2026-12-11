/**
 * Unique titles/descriptions per route , high-intent Delta Force cheats SERPs.
 * Titles ~50,60 chars; descriptions ~140,155 chars.
 * Primary keyword: Delta Force cheats / deltaforce-cheats.net
 */

export interface PageSeoEntry {
  title: string;
  description: string;
}

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  '/': {
    title: 'Buy Delta Force Cheats | ESP Soft Aim Map Overlay',
    description:
      'Buy Delta Force cheats for Steam PC. Player ESP, soft aim, loot filters and map overlay for Warfare and Operations. Check status, then pick a tier.',
  },
  '/products/deltaforce-cheats/': {
    title: 'Buy Delta Force Cheats | Lite, Pro, Elite Compare',
    description:
      'Compare and buy Delta Force cheats for Steam or the official launcher. Lite, Pro, Elite, HWID, UGC and utilities with module lists and checkout.',
  },
  '/products/deltaforce-cheats/elite/': {
    title: 'Buy Delta Force Elite Cheats | Full ESP & Aimbot',
    description:
      'Buy Delta Force Elite cheats: player ESP, soft aim, loot ESP, map overlay, loot farm tools and priority patch updates for Steam PC.',
  },
  '/products/deltaforce-cheats/hwid-spoofer/': {
    title: 'Buy Delta Force HWID Spoofer | Reset Hardware Ban IDs',
    description:
      'Buy a Delta Force HWID spoofer to rotate disk, MAC and GPU IDs after Anti-Cheat Expert (ACE) flags your hardware. Portal setup guide and Discord help included.',
  },
  '/products/deltaforce-cheats/ugc/': {
    title: 'Buy Delta Force UGC Unban Tools | Steam Account Recovery',
    description:
      'Buy Delta Force UGC unban tools for Steam holds, bans and restrictions,document cases, track status and rebuild access with structured appeal workflows.',
  },
  '/products/deltaforce-cheats/skin-changer/': {
    title: 'Buy Delta Force Skin unlock | Unlock PC Cosmetics Fast',
    description:
      'Buy Delta Force Skin unlock for Steam PC,unlock weapon and character cosmetics locally with catalog search, favorites list and loadout preview tools.',
  },
  '/products/deltaforce-cheats/cloud-dma/': {
    title: 'Buy Cloud DMA for Delta Force | No Local Card',
    description:
      'Buy Cloud DMA for Delta Force cheats,out-of-process cloud loader, no local DMA card. Portal key delivery, setup walkthrough and lifetime access options.',
  },
  '/products/deltaforce-cheats/utilities/': {
    title: 'Buy Delta Force Utilities | Spoofer Skin unlock Cloud',
    description:
      'Compare HWID Spoofer, UGC recovery, Skin unlock and Cloud DMA for Delta Force,feature lists, use cases and product pages before you open checkout.',
  },
  '/blog/': {
    title: 'Delta Force Cheats Guides | ESP Soft Aim Map Overlay',
    description:
      'Read Delta Force cheats buy guides: ESP, soft aim, map overlay, FOV, HWID recovery after bans, and loader setup notes for Windows Steam PC.',
  },
  '/forum/': {
    title: 'Delta Force Cheats Forum | Checkout Loader & Patch Q&A',
    description:
      'Buyer community for Delta Force cheats: checkout delivery, Windows loader setup, patch-day status, HWID swaps and support tickets,unique Q&A, not blog reprints.',
  },
  '/reviews/': {
    title: 'Delta Force Cheats Reviews | Verified Buyer Ratings 2026',
    description:
      'Buyer reviews for Delta Force Elite, HWID Spoofer, UGC, Skin unlock and Cloud DMA. Ratings and setup notes after checkout on deltaforce-cheats.net.',
  },
  '/faq/': {
    title: 'Delta Force Cheats FAQ | Setup Ban Risk Before You Buy',
    description:
      'Delta Force cheats FAQ before you buy: Windows and Steam setup, Elite modules, map overlay, ban risk, checkout delivery and HWID reset steps today.',
  },
  '/terms/': {
    title: 'Delta Force Cheats Terms of Sale | License Refund Rules',
    description:
      'Legal terms for purchasing Delta Force cheats licenses on deltaforce-cheats.net,delivery, personal-use limits, refunds, ban risk and acceptable product use.',
  },
  '/about/': {
    title: 'About Delta Force Cheats | Store Guides and Support Hub',
    description:
      'About Delta Force Cheats: buy Delta Force cheats for Warfare and Operations,tiers, utilities, patch-day loader updates and honest status notes after checkout.',
  },
  '/support/': {
    title: 'Delta Force Cheats Support | Delivery Uptime & FAQ Help',
    description:
      'Delta Force cheats support hub: worldwide digital delivery, reliable uptime, fast responses, FAQ and buy guides for loader, HWID and checkout questions.',
  },
  '/status/': {
    title: 'Delta Force Cheats Status | Online Updating Offline',
    description:
      'Live status for Delta Force Elite, HWID Spoofer, UGC, Skin unlock and Cloud DMA. Online means load; Updating or Offline means wait after patches.',
  },
  '/privacy/': {
    title: 'Delta Force Cheats Privacy Policy | Cookies Data Rights',
    description:
      'Privacy policy for deltaforce-cheats.net,cookies, analytics, support ticket data, checkout partners, retention rules and your rights when browsing or buying.',
  },
};

export function normalizeSeoPath(pathname: string): string {
  let path = pathname || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return path;
}

export function getPageSeoEntry(pathname: string): PageSeoEntry | undefined {
  return PAGE_SEO[normalizeSeoPath(pathname)];
}
