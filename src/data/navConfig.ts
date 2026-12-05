export type MorphColumnId = "studio" | "garments" | "accessories" | "atelier";
export type DrawerColumnId = MorphColumnId | "right";

export interface MorphColumn {
  id: MorphColumnId;
  parentLabel: string;
  items: string[];
  waveOffset: number;
}

export const MORPH_COLUMNS: MorphColumn[] = [
  {
    id: "studio",
    parentLabel: "STUDIO",
    items: ["STUDIO", "LOOKBOOK"],
    waveOffset: 0,
  },
  {
    id: "garments",
    parentLabel: "GARMENTS",
    items: ["OUTERWEAR", "TOPS", "BOTTOMS"],
    waveOffset: 0.025,
  },
  {
    id: "accessories",
    parentLabel: "ACCESSORIES",
    items: ["HEADWEAR", "TIMEPIECE", "JEWELRY", "FOOTWEAR"],
    waveOffset: 0.05,
  },
  {
    id: "atelier",
    parentLabel: "ATELIER",
    items: ["MODELS", "UPLOAD", "TUTORIAL", "ABOUT"],
    waveOffset: 0.075,
  },
];

// Scroll range (px) over which Hero multi-row list scrubs smoothly into parent single row.
// Unfolding only occurs when scrolling back above SCRUB_END_Y (never on below-fold upward scroll).
export const SCRUB_START_Y = 56;
export const SCRUB_END_Y = 340;

export function clamp01(value: number): number {
  return value < 0 ? 0 : value > 1 ? 1 : value;
}

export function smoothstep(t: number): number {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
}

export function easeOutCubic(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

export function getScrollProgress(scrollY: number): number {
  return clamp01((scrollY - SCRUB_START_Y) / (SCRUB_END_Y - SCRUB_START_Y));
}
