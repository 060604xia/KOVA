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

export const SHOP_NAV_ROUTES: Record<string, string> = {
  OUTERWEAR: "/shop?category=outerwear",
  TOPS: "/shop?category=tops",
  BOTTOMS: "/shop?category=bottoms",
  HEADWEAR: "/shop?category=accessories&slot=headwear",
  TIMEPIECE: "/shop?category=accessories&slot=timepiece",
  JEWELRY: "/shop?category=accessories&slot=jewelry",
  FOOTWEAR: "/shop?category=accessories&slot=footwear",
};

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

export interface NavTimelineTargets {
  header: HTMLElement | null;
  heroItems: Record<string, (HTMLButtonElement | null)[]>;
  parentButtons: Record<string, HTMLButtonElement | null>;
  rightSearch: HTMLButtonElement | null;
  reducedMotion: boolean;
}

/**
 * 1:1 scroll-linked 2-phase timeline p ∈ [0, 1] directly on GPU transforms:
 * Phase 1 (0.00 -> 0.56): reverse-order line-by-line upward mask retraction
 * Breath  (0.56 -> 0.63): empty beat (zero text overlap)
 * Phase 2 (0.63 -> 1.00): parent labels rise into Row 1 with left-to-right wave
 */
export function applyNavTimeline(p: number, targets: NavTimelineTargets): boolean {
  const clamped = clamp01(p);
  const { header, heroItems, parentButtons, rightSearch, reducedMotion } = targets;

  if (header) {
    header.dataset.navState = clamped >= 0.85 ? "collapsed" : "expanded";
  }

  MORPH_COLUMNS.forEach((col) => {
    const n = col.items.length;
    const itemNodes = heroItems[col.id] ?? [];

    for (let i = 0; i < n; i++) {
      const node = itemNodes[i];
      if (!node) continue;
      const revIdx = n - 1 - i;
      const start = revIdx * 0.085;
      const end = start + 0.27;
      const t = smoothstep((clamped - start) / (end - start));

      node.style.transform = reducedMotion
        ? "translate3d(0, 0, 0)"
        : `translate3d(0, ${(-t * 112).toFixed(2)}%, 0)`;
      node.style.opacity = (1 - t).toFixed(3);
      node.style.pointerEvents = clamped < 0.45 ? "auto" : "none";
    }

    const parentNode = parentButtons[col.id];
    if (parentNode) {
      const pStart = 0.63 + col.waveOffset;
      const pEnd = Math.min(1, pStart + 0.29);
      const pt = easeOutCubic((clamped - pStart) / (pEnd - pStart));

      parentNode.style.transform = reducedMotion
        ? "translate3d(0, 0, 0)"
        : `translate3d(0, ${((1 - pt) * 108).toFixed(2)}%, 0)`;
      parentNode.style.opacity = pt.toFixed(3);
      parentNode.style.pointerEvents = clamped >= 0.82 ? "auto" : "none";
    }
  });

  if (rightSearch) {
    const rt = smoothstep((clamped - 0.06) / 0.36);
    rightSearch.style.transform = reducedMotion
      ? "translate3d(0, 0, 0)"
      : `translate3d(0, ${(-rt * 112).toFixed(2)}%, 0)`;
    rightSearch.style.opacity = (1 - rt).toFixed(3);
    rightSearch.style.pointerEvents = clamped < 0.45 ? "auto" : "none";
  }

  return clamped >= 0.82;
}
