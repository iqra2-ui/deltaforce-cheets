import type { BlogPostFull } from './types';

/**
 * Short-slug guides distilled from current Delta Force feature listings.
 * Branded for deltaforce-cheats.net only , no third-party seller names.
 */
export const featureGuidePosts: BlogPostFull[] = [
  {
    tag: 'Features',
    title: 'Delta Force Map Overlay: Minimap Markers, Zoom and FOV Cone',
    slug: 'map-overlay',
    searchIntent: 'informational',
    seoTitle: 'Delta Force Map Overlay Guide | Minimap Markers',
    image: '/images/blog/df-aimbot-combat.webp',
    imageAlt: 'Delta Force alley fight with ESP boxes and soft aim markers between buildings',
    desc: 'How Delta Force map overlay works: zoom, distance rings, FOV cone and entity markers versus on-screen ESP in Warfare and Operations.',
    date: 'Nov 11, 2026',
    readTime: '7 min read',
    author: 'Delta Force Cheats Editorial',
    body: [
      {
        type: 'p',
        text: 'Delta Force map overlay is a separate view from player ESP and soft aim. It plots supported entities on a compact map with zoom, distance rings, an FOV cone and entity tracking so you see space,not only boxes through walls.',
      },
      {
        type: 'p',
        text: 'Use map overlay when you need rotate timing: who is flanking the extract point, which AI patrol closed the approach, which vehicle is still contested. Pair it with [ESP](/blog/esp/) for close reads and [aimbot](/blog/aimbot/) only when a fight is already committed.',
      },
      { type: 'h2', text: 'What the map overlay menu usually includes' },
      {
        type: 'ul',
        items: [
          'Zoom , tighten for compound fights or pull out for full-map rotates',
          'Distance rings , quick range bands without counting meters',
          'FOV cone , show what your camera can currently cover',
          'Entity tracking , players, NPCs, vehicles or loot classes you enable',
        ],
      },
      { type: 'h2', text: 'Map overlay vs ESP vs off-screen arrows' },
      {
        type: 'p',
        text: 'ESP draws boxes, skeletons and tags in the 3D view. Off-screen arrows point at supported entities outside your frame. Map overlay answers “where on the map?” without stacking every label on your screen. Do not assume every tracked object appears in all three systems,enable what you need per Operations session.',
      },
      {
        type: 'cta',
        title: 'Compare Delta Force map overlay tiers',
        text: 'Map overlay and awareness modules ship with Lite upward,confirm live status, then unlock access.',
        href: '/go/deltaforce/',
      },
      {
        type: 'p',
        text: 'Related: [vehicle ESP](/blog/vehicles/) · [loot ESP](/blog/loot/) · [features map](/blog/features/). Check the status banner after every Delta Force patch.',
      },
    ],
  },
  {
    tag: 'Features',
    title: 'Delta Force Loot ESP: Weapons, Ammo, Armor and Equipment',
    slug: 'loot',
    seoTitle: 'Delta Force Loot ESP Guide | Weapons Ammo Armor',
    image: '/images/blog/df-loot-esp.webp',
    imageAlt: 'Delta Force rooftop view with ESP highlighting players and loot across the block',
    desc: 'Loot ESP shows supported weapons, ammo, armor and equipment through walls,what it does and what loot overlays never do.',
    date: 'Nov 11, 2026',
    readTime: '6 min read',
    author: 'Delta Force Cheats Editorial',
    body: [
      {
        type: 'p',
        text: 'Delta Force loot ESP is world-item information: supported weapons, ammunition, armor and equipment tagged beyond the default HUD. It helps you decide whether a crate, stash or corpse is worth the risk before you commit.',
      },
      {
        type: 'p',
        text: 'It does not create loot, change drop rates, duplicate inventories or print unlimited cash. Searches for [money glitches](/blog/money/) and [dupes](/blog/dupe/) describe different,and usually unverified,behavior.',
      },
      { type: 'h2', text: 'Practical loot ESP filters' },
      {
        type: 'ul',
        items: [
          'Start with weapons and armor only,phones and clutter drown fight focuses',
          'Raise max distance slowly; long-range tags add noise on open roads',
          'Combine with [map overlay](/blog/map-overlay/) when you need map context, not a wall of labels',
          'Save an “Operations” and a “Warfare” preset so you are not retuning mid-fight',
        ],
      },
      {
        type: 'cta',
        title: 'Get loot ESP access',
        text: 'Loot overlays ship with awareness tiers,secure checkout after you confirm Online status.',
        href: '/go/deltaforce/',
      },
      {
        type: 'p',
        text: 'Also: [jewelry / shop ESP](/blog/esp/) · [vehicle ESP](/blog/vehicles/) · [wallhack meaning](/blog/deltaforce-esp-wallhack/).',
      },
    ],
  },
  {
    tag: 'Features',
    title: 'Delta Force Vehicle ESP: Drivers, Speed and Status Tags',
    slug: 'vehicles',
    seoTitle: 'Delta Force Vehicle ESP Guide | Drivers & Speed',
    image: '/images/blog/df-menu-hud.webp',
    imageAlt: 'Delta Force Operations interior with wallhack boxes on operators and loot objective markers',
    desc: 'Vehicle ESP for Delta Force rotates and extracts: drivers, speed and status tags on Warfare and Operations maps.',
    date: 'Nov 11, 2026',
    readTime: '6 min read',
    author: 'Delta Force Cheats Editorial',
    body: [
      {
        type: 'p',
        text: 'Delta Force vehicle ESP highlights supported vehicles with fields such as drivers, speed and vehicle status. In Warfare and Operations rotates, that information is distinct from player boxes.',
      },
      {
        type: 'p',
        text: 'Use it to spot occupied rides, abandoned loot haulers and AI patrol vehicles before they close a corner. It does not spawn vehicles, unlock cars or rewrite ownership,only overlays what the current build can read.',
      },
      { type: 'h2', text: 'When vehicle ESP earns its place' },
      {
        type: 'ul',
        items: [
          'Long rotates where audio alone is late',
          'Extract points when you need a free vehicle, not an occupied trap',
          'Warfare flanks when a silent driver parks for an ambush',
        ],
      },
      {
        type: 'cta',
        title: 'Unlock vehicle ESP',
        text: 'Compare tiers with vehicle overlays, then checkout when status is green.',
        href: '/go/deltaforce/',
      },
      {
        type: 'p',
        text: 'Pair with [map overlay](/blog/map-overlay/) and [camera ESP](/blog/cameras/) for full route awareness.',
      },
    ],
  },
  {
    tag: 'Features',
    title: 'Delta Force Camera ESP: Normal, Broken and Alarm States',
    slug: 'cameras',
    seoTitle: 'Delta Force Camera ESP | Alarm States Guide',
    image: '/images/blog/long-range-esp.webp',
    imageAlt: 'Delta Force long-range ESP tracking distant players across an open street',
    desc: 'Camera ESP for Delta Force compounds: Normal, Broken and Alarm states, and what overlays never disable or auto-complete.',
    date: 'Nov 11, 2026',
    readTime: '5 min read',
    author: 'Delta Force Cheats Editorial',
    body: [
      {
        type: 'p',
        text: 'Camera ESP shows supported security cameras and their states,commonly Normal, Broken and Alarm,so you know whether a compound or Operations interior is already hot before you push in.',
      },
      {
        type: 'p',
        text: 'Overlays are not the same as disabling cameras, removing alarm triggers or auto-completing objectives. Treat camera ESP as information: plan the approach, then play the encounter yourself.',
      },
      { type: 'h2', text: 'Operations workflow tip' },
      {
        type: 'ul',
        items: [
          'Scan for Alarm before you commit the entry',
          'Mark Broken cams so you do not waste time on dead hardware',
          'Keep [loot ESP](/blog/loot/) filtered so camera tags stay readable',
        ],
      },
      {
        type: 'cta',
        title: 'Get Operations-ready overlays',
        text: 'Camera and interior ESP live on Delta Force Cheats tiers,check status, then get access.',
        href: '/go/deltaforce/',
      },
    ],
  },
  {
    tag: 'Features',
    title: 'Delta Force No Recoil, No Spread and No Sway Explained',
    slug: 'recoil',
    seoTitle: 'Delta Force No Recoil No Spread No Sway Explained',
    image: '/images/blog/df-map-overlay.webp',
    imageAlt: 'Delta Force hack menu panel with ESP and aim modules toggled beside live gameplay',
    desc: 'What No Recoil, No Spread and No Sway change on Delta Force weapons,and what they are not (ammo, damage or spawning).',
    date: 'Nov 11, 2026',
    readTime: '6 min read',
    author: 'Delta Force Cheats Editorial',
    body: [
      {
        type: 'p',
        text: 'Three listed weapon-handling helpers are No Recoil, No Spread and No Sway. They target the corresponding supported weapon behaviors so sprays and scoped shots stay controllable.',
      },
      {
        type: 'p',
        text: 'They are not unlimited ammo, damage multipliers, instant kills or weapon spawning. Keep expectations tied to the live menu,not viral “god gun” clips.',
      },
      { type: 'h2', text: 'Sensible tuning' },
      {
        type: 'ul',
        items: [
          'Enable one helper at a time in Operations before Warfare',
          'Match profiles to pistols vs rifles instead of one global nuke',
          'Leave a soft residual recoil so your spray still looks human on death cams',
          'Re-check after patches,weapon tables change in Early Access',
        ],
      },
      {
        type: 'cta',
        title: 'Get weapon helpers',
        text: 'Weapon profiles ship with combat tiers,secure checkout on deltaforce-cheats.net.',
        href: '/go/deltaforce/',
      },
      {
        type: 'p',
        text: 'Also: [aimbot bones](/blog/bones/) · [aimbot FOV](/blog/fov/) · [config tips](/blog/settings/).',
      },
    ],
  },
  {
    tag: 'Features',
    title: 'Delta Force Target Filters: Players, AI Guards and NPCs',
    slug: 'roles',
    seoTitle: 'Delta Force Target Filters | Players AI NPCs',
    image: '/images/blog/df-fight-a.webp',
    imageAlt: 'Delta Force intense PvP fight with ESP and aim assist tracking multiple opponents',
    desc: 'Role filters for soft aim and ESP: operators, AI guards and NPCs, plus Ignore Dead, Knocked and In Vehicle options.',
    date: 'Nov 11, 2026',
    readTime: '6 min read',
    author: 'Delta Force Cheats Editorial',
    body: [
      {
        type: 'p',
        text: 'Delta Force mixes player squads with AI. Soft aim and ESP work better when filters limit eligible targets to operators, AI guards or NPCs,and when Ignore Dead, Ignore Knocked and Ignore In Vehicle cut noise.',
      },
      {
        type: 'p',
        text: 'Filters restrict who the assist or overlay considers. They do not prove every NPC or player is always tracked. After each patch, re-test one filter set in Operations.',
      },
      { type: 'h2', text: 'Suggested presets' },
      {
        type: 'table',
        headers: ['Preset', 'Enable', 'Disable'],
        rows: [
          ['Operations push', 'Operators, AI guards', 'NPC clutter'],
          ['Quiet loot run', 'NPCs as needed', 'Aggressive aim filters'],
          ['Warfare PvP', 'Operators / players', 'Dead and knocked'],
        ],
      },
      {
        type: 'cta',
        title: 'Tune aim + ESP filters',
        text: 'Role filters ship with Pro/Elite combat suites,compare tiers then get access.',
        href: '/go/deltaforce/',
      },
      {
        type: 'p',
        text: 'Deep dives: [aimbot](/blog/aimbot/) · [player ESP](/blog/esp/) · [bones](/blog/bones/).',
      },
    ],
  },
  {
    tag: 'Guides',
    title: 'Delta Force Money Glitch: Is Unlimited Cash Real?',
    slug: 'money',
    searchIntent: 'informational',
    seoTitle: 'Delta Force Money Glitch | Unlimited Cash Truth',
    image: '/images/blog/df-menu-hud.webp',
    imageAlt: 'Delta Force mid-range gunfight with ESP health tags and soft aim assisting tracking',
    desc: 'Money glitch and infinite cash searches for Delta Force explained: why unlimited money claims are unverified and what loot ESP actually does.',
    date: 'Nov 11, 2026',
    readTime: '11 min read',
    author: 'Delta Force Cheats Editorial',
    body: [
      {
        type: 'p',
        text: 'Delta Force money glitch, infinite money and cash glitch are high-volume searches. They usually point at bug videos, cheat tables or economy rumors,not a maintained product feature on deltaforce-cheats.net.',
      },
      {
        type: 'p',
        text: 'No current working unlimited-money method is verified for this site. Delta Force Cheats listings do not advertise cash generation, money editing or multipliers. Early Access balance patches invalidate old clips fast.',
      },
      { type: 'h2', text: 'Why money-glitch clips go stale' },
      {
        type: 'p',
        text: 'Delta Force entered Steam Early Access with frequent economy and anti-cheat tweaks. A method filmed last week can fail after a single server-side patch even if the client looks identical. Clips rarely show the build number, ACE revision or whether the session was offline Operations versus online Warfare.',
      },
      {
        type: 'ul',
        items: [
          'Client-only edits often desync and get rolled back on reconnect',
          'Shared “tables” are common malware droppers for Steam credentials',
          'Public Discord pastebins reuse the same hash long after it was burned',
        ],
      },
      { type: 'h2', text: 'What Delta Force Cheats actually lists' },
      {
        type: 'p',
        text: 'Combat and awareness modules help you finish Operations and Warfare fights more consistently. They do not print currency. If a seller promises infinite cash as a toggle, treat that claim as unverified marketing,not something we ship.',
      },
      {
        type: 'table',
        headers: ['Search phrase', 'Usually means', 'Supported here'],
        rows: [
          ['Money glitch / infinite cash', 'Economy exploit or editor', 'No'],
          ['Loot ESP', 'See world items through walls', 'Yes , [loot](/blog/loot/)'],
          ['Map overlay / vehicle ESP', 'Route and chase reads', 'Yes , [map overlay](/blog/map-overlay/), [vehicles](/blog/vehicles/)'],
          ['Free money EXE', 'Unsigned download', 'Avoid , see [free](/blog/free/)'],
        ],
      },
      { type: 'h2', text: 'Operations checklist before you chase a “glitch”' },
      {
        type: 'ul',
        items: [
          'Note the Delta Force build and check the live status banner on deltaforce-cheats.net',
          'Reproduce the claim in Operations first,never on a fresh paid account',
          'If cash only appears locally until reconnect, it is not a stable economy exploit',
          'Prefer [loot ESP](/blog/loot/) routes over random memory editors',
          'Keep one named config so you can roll back overlays after testing',
        ],
      },
      { type: 'h2', text: 'What actually helps farming' },
      {
        type: 'ul',
        items: [
          '[Loot ESP](/blog/loot/) to find supported weapons and equipment faster',
          '[Map overlay](/blog/map-overlay/) and [vehicle ESP](/blog/vehicles/) for safer routes',
          '[Camera ESP](/blog/cameras/) so you do not walk into hot alarm states',
          'Combat tiers for PvP risk,not printing currency',
        ],
      },
      { type: 'h2', text: 'Operations money-claim drill (write it down)' },
      {
        type: 'p',
        text: 'Spend ten minutes in Operations with a notepad,not a main Warfare character. For each claim you test: (1) screenshot the starting cash, (2) run the alleged steps once, (3) screenshot the ending cash, (4) fully exit to desktop and relaunch Delta Force, (5) check whether the balance survived. If step 5 fails, stop. That is a client desync or a temporary UI glitch, not a durable money method worth risking a ban over.',
      },
      {
        type: 'ul',
        items: [
          'Never paste unknown console strings from TikTok comments into a live session',
          'Never download “cash menus” that ask you to turn off Windows Defender first',
          'If a seller demands remote desktop access “to enable money,” that is social engineering',
        ],
      },
      {
        type: 'p',
        text: 'Treat random “free money” executables as malware risks. Prefer portal delivery after checkout and keep the live status banner in mind. Editorial process and named editors: [About](/about/).',
      },
      {
        type: 'cta',
        title: 'Want real awareness tools instead?',
        text: 'Loot ESP and combat modules are listed on the products hub,no fake money editors. Re-check live status before checkout.',
        href: '/products/deltaforce-cheats/',
      },
      {
        type: 'p',
        text: 'Related myths: [dupe glitch](/blog/dupe/) · [free cheats](/blog/free/). Primary shop URL: [Elite](/products/deltaforce-cheats/elite/).',
      },
    ],
  },
  {
    tag: 'Guides',
    title: 'Delta Force Dupe Glitch: Duplication Claims vs Reality',
    slug: 'dupe',
    searchIntent: 'informational',
    seoTitle: 'Delta Force Dupe Glitch | Why Clips Go Stale',
    image: '/images/blog/df-fight-c.webp',
    imageAlt: 'Delta Force outdoor shootout with ESP boxes on rivals near vehicles and compounds',
    desc: 'Dupe and duplication glitch searches for Delta Force: why clips die after patches and why loot ESP is awareness, not item copying.',
    date: 'Nov 11, 2026',
    readTime: '10 min read',
    author: 'Delta Force Cheats Editorial',
    body: [
      {
        type: 'p',
        text: 'Delta Force dupe, dupe glitch and duplication glitch usually mean unexpected item copying. A video or forum post does not prove a method still works after the next Steam build.',
      },
      {
        type: 'p',
        text: 'Delta Force Cheats does not advertise duplication. [Loot ESP](/blog/loot/) can display supported items; information overlays are not the same as making extra copies.',
      },
      { type: 'h2', text: 'Glitch vs exploit vs third-party software' },
      {
        type: 'ul',
        items: [
          'Glitch , unexpected game behavior that may be patched without notice',
          'Exploit , intentional abuse of a weakness, often banned when detected',
          'Third-party cheat , separate software that adds overlays or aim assists',
        ],
      },
      {
        type: 'p',
        text: 'Our catalog is third-party software for awareness and combat assists,not a promise of stable economy exploits. Mixing categories is how shoppers buy the wrong SKU.',
      },
      { type: 'h2', text: 'How to evaluate a “working dupe” claim' },
      {
        type: 'ul',
        items: [
          'Confirm whether items survive a full relog and a server hop',
          'Check whether only you see the copy or other players do too',
          'Record the Delta Force build date before and after the alleged steps',
          'Never run unsigned “dupe tools” that ask for Steam credentials',
        ],
      },
      { type: 'h2', text: 'Operations duplication drill (documentation only)' },
      {
        type: 'p',
        text: 'Use Operations to document claims,not to farm online inventories. Write one sentence for each step you tried, whether the item persisted after reconnect, and whether the status banner was Online. If the copy vanishes on reconnect, it was a local desync, not a durable dupe.',
      },
      {
        type: 'table',
        headers: ['Observation', 'Likely meaning', 'Next step'],
        rows: [
          ['Item only on your client', 'Desync / local preview', 'Stop; do not risk main account'],
          ['Item gone after patch', 'Hotfix closed the hole', 'Archive the clip; do not chase'],
          ['Seller sells “dupe menu”', 'Unsigned third-party risk', 'Read [free](/blog/free/)'],
          ['Need better loot reads', 'Awareness tooling', 'Use [loot ESP](/blog/loot/)'],
        ],
      },
      { type: 'h2', text: 'Operations duplication notebook' },
      {
        type: 'ul',
        items: [
          'Start Operations with a junk loadout you can afford to lose',
          'Photograph inventory before and after the alleged dupe steps',
          'Force a full game restart, then check whether the copy remains',
          'If only your client shows the item, log the result as desync and stop',
          'Cross-link your notes to the Delta Force build date and status banner label',
        ],
      },
      {
        type: 'p',
        text: 'Loot ESP helps you find items; it does not mint extras. Keep that distinction clear when a clip labels ESP as a “dupe.” Corrections and editorial contacts: [About](/about/).',
      },
      {
        type: 'cta',
        title: 'See supported features',
        text: 'Read the features map on deltaforce-cheats.net, then checkout for overlay and aim suites.',
        href: '/go/deltaforce/',
      },
      {
        type: 'p',
        text: 'Also: [money glitch](/blog/money/) · [free downloads](/blog/free/) · [About / corrections](/about/).',
      },
    ],
  },
  {
    tag: 'Guides',
    title: 'Free Delta Force Cheats: Download Risks and Safer Alternatives',
    slug: 'free',
    searchIntent: 'informational',
    seoTitle: 'Free Delta Force Cheats | Download Risks Explained',
    image: '/images/blog/df-player-esp.webp',
    imageAlt: 'Delta Force plaza firefight with multiple ESP boxes and distance readouts on rivals',
    desc: 'Free Delta Force cheat downloads: malware risk, fake “safe” files, and why portal licenses beat random links.',
    date: 'Nov 11, 2026',
    readTime: '10 min read',
    author: 'Delta Force Cheats Editorial',
    body: [
      {
        type: 'p',
        text: 'Players search Delta Force cheats free, free cheats and hack download because the game is free to play. Paid access and free game are different things. Delta Force Cheats sells licenses delivered through a portal on deltaforce-cheats.net,not anonymous EXE packs.',
      },
      {
        type: 'p',
        text: 'Unknown downloads can contain malware or steal Steam sessions. The words free and undetected in a filename do not prove a tool works, is safe or matches our live status.',
      },
      { type: 'h2', text: 'Red flags in “free cheat” packs' },
      {
        type: 'ul',
        items: [
          'Password-protected archives with no publisher identity',
          'Requests for Steam username/password or email codes',
          '“Disable antivirus” as step one of the install guide',
          'Mirrors hosted on random file lockers with changing domains',
        ],
      },
      { type: 'h2', text: 'Safer path on deltaforce-cheats.net' },
      {
        type: 'ul',
        items: [
          'Confirm Online on the site banner after patches',
          'Buy only via Get access → partner checkout → portal loader',
          'Skip Discord DM “free keys” and random forum mirrors',
          'Read [are Delta Force cheats safe?](/blog/are-deltaforce-cheats-safe/) before first launch',
          'Use [Steam PC notes](/blog/steam/) for Windows / Borderless requirements',
        ],
      },
      { type: 'h2', text: 'What you should download instead' },
      {
        type: 'p',
        text: 'After checkout, only run files from your operator portal. That keeps the loader tied to the license you paid for and to the build that matches the status banner. We do not distribute loaders through public Google Drive folders.',
      },
      {
        type: 'table',
        headers: ['Source', 'Trust', 'Notes'],
        rows: [
          ['Portal after checkout', 'Intended path', 'Matches live status'],
          ['Official Discord ticket links', 'Support only', 'Never pay in DMs'],
          ['Random “UC” mirrors', 'High risk', 'Not affiliated'],
          ['Email attachments', 'Reject', 'Common malware vector'],
        ],
      },
      { type: 'h2', text: 'Operations hygiene before any first launch' },
      {
        type: 'ul',
        items: [
          'Create or use a throwaway Steam account for experiments,never your primary banked account',
          'Confirm Windows Defender or your AV is not disabled “because the free pack said so”',
          'Launch Delta Force once clean (no third-party tools) to confirm ACE initializes',
          'Only after checkout, start the portal loader, then Delta Force, then a short Operations session',
          'If anything looks off, stop and read [are Delta Force cheats safe?](/blog/are-deltaforce-cheats-safe/)',
        ],
      },
      {
        type: 'p',
        text: 'Paid access is not a ban guarantee,it is a delivery channel with status pauses and support tickets. Named editors and corrections: [About](/about/).',
      },
      {
        type: 'cta',
        title: 'Get portal access',
        text: 'Licensed loader delivery after checkout on deltaforce-cheats.net,no random free EXE.',
        href: '/go/deltaforce/',
      },
      {
        type: 'p',
        text: 'Myths nearby: [money](/blog/money/) · [dupe](/blog/dupe/). Editorial standards: [About](/about/).',
      },
    ],
  },
  {
    tag: 'Guides',
    title: 'Delta Force Cheats on Steam PC: Windows, Display Modes and ACE',
    slug: 'steam',
    searchIntent: 'informational',
    seoTitle: 'Delta Force Cheats Steam PC | Windows & ACE',
    image: '/images/blog/df-esp-loot.webp',
    imageAlt: 'Delta Force combat scene with custom map overlay and ESP player tags during a shootout',
    desc: 'Steam PC requirements for Delta Force Cheats: Windows 10/11, Borderless or Windowed, and Anti-Cheat Expert (ACE) checks after patches.',
    date: 'Nov 11, 2026',
    readTime: '7 min read',
    author: 'Delta Force Cheats Editorial',
    body: [
      {
        type: 'p',
        text: 'Delta Force on Steam PC mixes large Warfare battles with Operations extractions,PvP and PvE across maps like Zero Dam and Layali Grove. Delta Force Cheats targets the Steam PC client on Windows 10 and Windows 11.',
      },
      {
        type: 'p',
        text: 'Supported setups commonly include Intel and AMD CPUs, an external configuration, Borderless or Windowed display modes, and English/Chinese menus depending on build. Always re-check live status after game updates instead of assuming last week’s loader still applies.',
      },
      { type: 'h2', text: 'Before you buy' },
      {
        type: 'ul',
        items: [
          'Confirm Windows 10/11 and Steam launch path',
          'Prefer Borderless/Windowed if the guide asks for it',
          'Read [ACE errors](/blog/ace-error/) before assuming a ban',
          'Use [HWID Spoofer](/products/deltaforce-cheats/hwid-spoofer/) only for confirmed hardware flags',
        ],
      },
      {
        type: 'cta',
        title: 'Shop Steam PC access',
        text: 'Compare Lite, Pro and Elite for Windows Steam,then get access.',
        href: '/go/deltaforce/',
      },
      {
        type: 'p',
        text: 'Next: [buy guide](/blog/buy-guide/) · [patch day](/blog/patch-day/) · [anti-cheat notes](/blog/deltaforce-anti-cheat-undetected/).',
      },
    ],
  },
];
