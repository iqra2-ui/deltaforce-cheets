import { mediaById, type MediaAsset } from "./mediaLibrary";

/** Delta Force cheat gameplay screenshots. Every entry includes alt text. */

export interface GameplayImage {
  id: string;
  src: string;
  blogSrc: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

function fromMedia(asset: MediaAsset): GameplayImage {
  return {
    id: asset.id,
    src: asset.src,
    blogSrc: asset.blogSrc,
    alt: asset.alt,
    caption: asset.caption,
    captionDesc: asset.captionDesc,
  };
}

export const gameplayImages = {
  espMapOverlay: fromMedia(mediaById("df-esp-loot")),
  vehicleEsp: fromMedia(mediaById("df-menu-hud")),
  combatOverlay: fromMedia(mediaById("df-player-esp")),
  aimbotFov: fromMedia(mediaById("df-aimbot-combat")),
  airEsp: fromMedia(mediaById("df-map-overlay")),
  groundEsp: fromMedia(mediaById("df-loot-esp")),
  mapOverlayIcon: fromMedia(mediaById("df-map-overlay")),
  hackResults: fromMedia(mediaById("df-aimbot-combat")),
  menuVisuals: fromMedia(mediaById("df-night-combat")),
  menuWorld: fromMedia(mediaById("df-loot-esp")),
  menuAimbot: fromMedia(mediaById("df-night-combat")),
  menuMisc: fromMedia(mediaById("df-menu-hud")),
} as const satisfies Record<string, GameplayImage>;

export type GameplayImageId = keyof typeof gameplayImages;

export function getGameplayImage(id: GameplayImageId): GameplayImage {
  return gameplayImages[id];
}

export const gameplayImageList = Object.values(gameplayImages);

export function gameplayImageByIndex(i: number): GameplayImage {
  return gameplayImageList[i % gameplayImageList.length];
}
