/**
 * One primary URL per search intent , use on /products/deltaforce-cheats/ and internal linking.
 * Secondary URLs should support (not compete with) the primary.
 *
 * Blog titles/meta should match intentType:
 * - informational: answer-first H1, no “Buy” prefix
 * - commercial: compare / explained / suite language
 * - transactional: buy / activate / checkout language
 */
export type SeoIntentType = 'informational' | 'commercial' | 'transactional';

export interface SeoIntentRow {
  intent: string;
  intentType: SeoIntentType;
  primaryPath: string;
  primaryLabel: string;
  secondary: { path: string; label: string }[];
  rule: string;
}

export const SEO_INTENT_MAP: SeoIntentRow[] = [
  {
    intent: 'Buy / transactional Delta Force cheats',
    intentType: 'transactional',
    primaryPath: '/products/deltaforce-cheats/elite/',
    primaryLabel: 'Elite product page',
    secondary: [
      { path: '/products/deltaforce-cheats/', label: 'Products hub' },
      { path: '/blog/buy-guide/', label: 'Buy guide' },
      { path: '/blog/use-codes/', label: 'Activate after checkout' },
    ],
    rule: 'Money intent lands on Elite; buy-guide is the how-to; hub compares catalog SKUs only.',
  },
  {
    intent: 'Safe / status / ban risk',
    intentType: 'informational',
    primaryPath: '/blog/are-deltaforce-cheats-safe/',
    primaryLabel: 'Are Delta Force cheats safe?',
    secondary: [
      { path: '/blog/deltaforce-anti-cheat-undetected/', label: 'Anti-cheat & ACE ban' },
      { path: '/blog/undetected-deltaforce-hacks/', label: 'Loader hygiene notes' },
      { path: '/status/', label: 'Live status' },
    ],
    rule: 'Safety answers cite the safe guide; anti-cheat/loader posts deepen, not duplicate.',
  },
  {
    intent: 'HWID / hardware ban recovery',
    intentType: 'transactional',
    primaryPath: '/products/deltaforce-cheats/hwid-spoofer/',
    primaryLabel: 'HWID Spoofer product',
    secondary: [
      { path: '/blog/hwid/', label: 'HWID setup guide' },
      { path: '/blog/ace-error/', label: 'ACE errors first' },
      { path: '/products/deltaforce-cheats/utilities/', label: 'Utilities hub' },
    ],
    rule: 'Buy intent → product; how-to → blog/hwid; diagnose startup errors before selling HWID.',
  },
  {
    intent: 'Account / UGC recovery',
    intentType: 'transactional',
    primaryPath: '/products/deltaforce-cheats/ugc/',
    primaryLabel: 'UGC product',
    secondary: [
      { path: '/blog/ace-error/', label: 'ACE errors first' },
      { path: '/products/deltaforce-cheats/utilities/', label: 'Utilities hub' },
    ],
    rule: 'UGC buy intent stays on UGC; utilities page is the decision table.',
  },
  {
    intent: 'Aim assist / soft aim how-to',
    intentType: 'commercial',
    primaryPath: '/blog/aimbot/',
    primaryLabel: 'Aimbot guide',
    secondary: [
      { path: '/blog/bones/', label: 'Bone priority' },
      { path: '/blog/fov/', label: 'FOV tuning' },
      { path: '/blog/deltaforce-aimbot-silent-magic-bullet/', label: 'Silent / magic bullet risks' },
    ],
    rule: 'General aim → aimbot; bones/FOV are child topics; silent/magic is risk-only.',
  },
  {
    intent: 'ESP / wallhack how-to',
    intentType: 'commercial',
    primaryPath: '/blog/esp/',
    primaryLabel: 'ESP guide',
    secondary: [
      { path: '/blog/deltaforce-esp-wallhack/', label: 'Wallhack notes' },
      { path: '/blog/deltaforce-aimbot-esp-explained/', label: 'Aimbot + ESP overview' },
      { path: '/blog/loot/', label: 'Loot ESP' },
    ],
    rule: 'ESP how-to → esp; wallhack is synonym support; overview is for beginners only.',
  },
  {
    intent: 'Tier comparison / what to buy',
    intentType: 'commercial',
    primaryPath: '/products/deltaforce-cheats/elite/',
    primaryLabel: 'Elite product page',
    secondary: [
      { path: '/blog/lite-vs-pro/', label: 'Legacy Lite vs Pro notes' },
      { path: '/blog/elite/', label: 'Elite tier guide' },
      { path: '/blog/features/', label: 'Features map' },
      { path: '/products/deltaforce-cheats/', label: 'Products hub' },
    ],
    rule: 'Buy intent → Elite product; lite-vs-pro and features support comparison SERPs.',
  },
  {
    intent: 'Non-cheat settings / FPS',
    intentType: 'informational',
    primaryPath: '/blog/settings/',
    primaryLabel: 'Delta Force settings guide',
    secondary: [],
    rule: 'Keep as topical authority without forcing a cheat CTA in the first screen.',
  },
  {
    intent: 'Map overlay / minimap hack',
    intentType: 'informational',
    primaryPath: '/blog/map-overlay/',
    primaryLabel: 'Map overlay guide',
    secondary: [
      { path: '/blog/esp/', label: 'ESP guide' },
      { path: '/blog/vehicles/', label: 'Vehicle ESP' },
      { path: '/blog/map-overlay-predictor/', label: 'Elite setup notes' },
    ],
    rule: 'Map overlay intent stays on /blog/map-overlay/; ESP and vehicles support.',
  },
  {
    intent: 'Money glitch / infinite cash',
    intentType: 'informational',
    primaryPath: '/blog/money/',
    primaryLabel: 'Money glitch truth',
    secondary: [
      { path: '/blog/dupe/', label: 'Dupe glitch' },
      { path: '/blog/loot/', label: 'Loot ESP' },
    ],
    rule: 'Economy myths → money/dupe; loot ESP is the supported alternative.',
  },
  {
    intent: 'Free cheats / downloads',
    intentType: 'informational',
    primaryPath: '/blog/free/',
    primaryLabel: 'Free cheats risks',
    secondary: [
      { path: '/blog/are-deltaforce-cheats-safe/', label: 'Safety guide' },
      { path: '/blog/steam/', label: 'Steam PC compatibility' },
      { path: '/blog/buy-guide/', label: 'Buy guide' },
    ],
    rule: 'Free-download intent lands on risk education, then safety/Steam/buy path.',
  },
  {
    intent: 'Cloud DMA / loader delivery',
    intentType: 'commercial',
    primaryPath: '/products/deltaforce-cheats/cloud-dma/',
    primaryLabel: 'Cloud DMA product',
    secondary: [
      { path: '/blog/external/', label: 'Cloud DMA delivery guide' },
      { path: '/blog/undetected-deltaforce-hacks/', label: 'Loader hygiene' },
    ],
    rule: 'Buy Cloud DMA on the product page; /blog/external/ explains delivery without competing SKUs.',
  },
  {
    intent: 'Patch day / after update',
    intentType: 'informational',
    primaryPath: '/blog/patch-day/',
    primaryLabel: 'Patch day checklist',
    secondary: [
      { path: '/status/', label: 'Live status' },
      { path: '/blog/ace-error/', label: 'ACE errors' },
    ],
    rule: 'Patch SERPs → checklist first; status board for live labels.',
  },
  {
    intent: 'Cheat codes / console commands',
    intentType: 'informational',
    primaryPath: '/blog/cheat-codes/',
    primaryLabel: 'Cheat codes vs real cheats',
    secondary: [
      { path: '/blog/console-cmds/', label: 'Loader vs trainers' },
      { path: '/blog/what-are-deltaforce-cheats/', label: 'What are cheats' },
    ],
    rule: 'Code searches get the honesty page; trainers comparison is secondary.',
  },
];
