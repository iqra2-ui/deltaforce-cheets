/** Approved Delta Force gameplay screenshots with alt text. */
export const mediaLibrary = [
  {
    id: "df-esp-loot",
    src: "/images/hero/df-esp-loot.webp",
    blogSrc: "/images/blog/df-esp-loot.webp",
    alt: "Delta Force cheats ESP showing red and yellow player skeletons through walls with distance tags while ADS in a facility corridor",
    caption: "Player ESP through walls",
    captionDesc: "Skeleton ESP, distance labels and status tags while holding an angle",
  },
  {
    id: "df-aimbot-combat",
    src: "/images/hero/df-aimbot-combat.webp",
    blogSrc: "/images/blog/df-aimbot-combat.webp",
    alt: "Delta Force aimbot cheat scoped in on a target with hit feedback and EXP popup during a sniper engagement",
    caption: "Aimbot in scope view",
    captionDesc: "Scoped aim assist with hit feedback in a live fight",
  },
  {
    id: "df-player-esp",
    src: "/images/hero/df-player-esp.webp",
    blogSrc: "/images/blog/df-player-esp.webp",
    alt: "Delta Force cheats combat overlay with player ESP boxes during a Capture Sector Objectives fight in an urban trench",
    caption: "Combat ESP overlay",
    captionDesc: "Player ESP while pushing Capture Sector Objectives",
  },
  {
    id: "df-map-overlay",
    src: "/images/hero/df-map-overlay.webp",
    blogSrc: "/images/blog/df-map-overlay.webp",
    alt: "Delta Force cheats ESP from a trench with blue and green skeleton outlines, distance tags and a red aimbot FOV circle",
    caption: "ESP from cover",
    captionDesc: "Skeleton ESP and FOV circle from a trench angle",
  },
  {
    id: "df-night-combat",
    src: "/images/hero/df-night-combat.webp",
    blogSrc: "/images/blog/df-night-combat.webp",
    alt: "Delta Force cheats ESP indoors with green and red skeleton wallhacks, distance labels and a red aimbot FOV circle in a warehouse",
    caption: "Indoor ESP visuals",
    captionDesc: "Skeleton wallhack and aimbot FOV indoors",
  },
  {
    id: "df-loot-esp",
    src: "/images/hero/df-loot-esp.webp",
    blogSrc: "/images/blog/df-loot-esp.webp",
    alt: "Delta Force cheats player ESP on a desert ridge with blue and purple skeleton overlays, health bars and distance markers",
    caption: "Desert player ESP",
    captionDesc: "Long-range skeleton ESP across open ground",
  },
  {
    id: "df-menu-hud",
    src: "/images/hero/df-menu-hud.webp",
    blogSrc: "/images/blog/df-menu-hud.webp",
    alt: "Delta Force cheats wallhack with a blue skeleton ESP outline behind a metal wall and a red aimbot FOV circle near a desert building",
    caption: "Through-wall skeleton ESP",
    captionDesc: "Wallhack skeleton and FOV marker outdoors",
  },
] as const;

export type MediaAsset = (typeof mediaLibrary)[number];

const byId = Object.fromEntries(mediaLibrary.map((a) => [a.id, a])) as Record<
  string,
  MediaAsset
>;

export function mediaById(id: string): MediaAsset {
  const asset = byId[id];
  if (!asset) throw new Error(`Unknown media id: ${id}`);
  return asset;
}
