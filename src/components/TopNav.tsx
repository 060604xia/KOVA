"use client";

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { KovaWordmark } from "./KovaWordmark";
import { TopNavColumn, TopNavUtilityColumn } from "./TopNavColumn";
import type { ModelInputMode } from "@/data/modelPresets";
import {
  MORPH_COLUMNS,
  type DrawerColumnId,
  clamp01,
  easeOutCubic,
  getScrollProgress,
  smoothstep,
} from "@/data/navConfig";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function TopNav() {
  const [isParentMode, setIsParentMode] = useState(false);
  const [hoveredCol, setHoveredCol] = useState<DrawerColumnId | null>(null);
  const [pinnedCol, setPinnedCol] = useState<DrawerColumnId | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const heroItemRefs = useRef<Record<string, (HTMLButtonElement | null)[]>>({});
  const parentBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const rightSearchRef = useRef<HTMLButtonElement | null>(null);
  const parentModeRef = useRef(false);
  const reducedMotionRef = useRef(false);

  const activeDrawerCol: DrawerColumnId | null = isParentMode
    ? hoveredCol ?? pinnedCol
    : null;
  const isCurtainOpen = activeDrawerCol !== null;
  const isRightDrawerOpen = activeDrawerCol === "right";

  // 1:1 scroll-linked 2-phase timeline p ∈ [0, 1] directly on GPU transforms:
  // Phase 1 (0.00 -> 0.56): reverse-order line-by-line upward mask retraction
  // Breath  (0.56 -> 0.63): empty beat (zero text overlap)
  // Phase 2 (0.63 -> 1.00): parent labels rise into Row 1 with left-to-right wave
  const applyTimeline = useCallback((p: number) => {
    const clamped = clamp01(p);
    const reduced = reducedMotionRef.current;

    if (headerRef.current) {
      headerRef.current.dataset.navState =
        clamped >= 0.85 ? "collapsed" : "expanded";
    }

    const nextParentMode = clamped >= 0.82;
    if (nextParentMode !== parentModeRef.current) {
      parentModeRef.current = nextParentMode;
      setIsParentMode(nextParentMode);
      if (!nextParentMode) {
        setHoveredCol(null);
        setPinnedCol(null);
      }
    }

    MORPH_COLUMNS.forEach((col) => {
      const n = col.items.length;
      const itemNodes = heroItemRefs.current[col.id] ?? [];

      for (let i = 0; i < n; i++) {
        const node = itemNodes[i];
        if (!node) continue;
        const revIdx = n - 1 - i;
        const start = revIdx * 0.085;
        const end = start + 0.27;
        const t = smoothstep((clamped - start) / (end - start));

        node.style.transform = reduced
          ? "translate3d(0, 0, 0)"
          : `translate3d(0, ${(-t * 112).toFixed(2)}%, 0)`;
        node.style.opacity = (1 - t).toFixed(3);
        node.style.pointerEvents = clamped < 0.45 ? "auto" : "none";
      }

      const parentNode = parentBtnRefs.current[col.id];
      if (parentNode) {
        const pStart = 0.63 + col.waveOffset;
        const pEnd = Math.min(1, pStart + 0.29);
        const pt = easeOutCubic((clamped - pStart) / (pEnd - pStart));

        parentNode.style.transform = reduced
          ? "translate3d(0, 0, 0)"
          : `translate3d(0, ${((1 - pt) * 108).toFixed(2)}%, 0)`;
        parentNode.style.opacity = pt.toFixed(3);
        parentNode.style.pointerEvents = clamped >= 0.82 ? "auto" : "none";
      }
    });

    if (rightSearchRef.current) {
      const rt = smoothstep((clamped - 0.06) / 0.36);
      rightSearchRef.current.style.transform = reduced
        ? "translate3d(0, 0, 0)"
        : `translate3d(0, ${(-rt * 112).toFixed(2)}%, 0)`;
      rightSearchRef.current.style.opacity = (1 - rt).toFixed(3);
      rightSearchRef.current.style.pointerEvents =
        clamped < 0.45 ? "auto" : "none";
    }
  }, []);

  // Pure scroll-position sync: only unfolds above SCRUB_END_Y (zero below-fold recall)
  useIsomorphicLayoutEffect(() => {
    reducedMotionRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const syncScroll = () => {
      const y = window.scrollY;
      if (y < 56) setMobileMenuOpen(false);
      applyTimeline(getScrollProgress(y));
    };

    syncScroll();
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(syncScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [applyTimeline]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setHoveredCol(null);
        setPinnedCol(null);
        setMobileMenuOpen(false);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setHoveredCol(null);
        setPinnedCol(null);
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  const closeDrawers = useCallback(() => {
    setHoveredCol(null);
    setPinnedCol(null);
    setMobileMenuOpen(false);
  }, []);

  const scrollToTop = useCallback(() => {
    closeDrawers();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [closeDrawers]);

  const scrollToModelSetup = useCallback(
    (mode: ModelInputMode) => {
      closeDrawers();
      window.dispatchEvent(
        new CustomEvent("kova:model-mode", { detail: { mode } })
      );
      const el = document.getElementById("model-setup");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [closeDrawers]
  );

  const handleNavClick = useCallback(
    (label: string) => {
      if (label === "MODELS" || label === "STUDIO") {
        scrollToModelSetup("presets");
      } else if (label === "UPLOAD") {
        scrollToModelSetup("upload");
      } else if (label === "TUTORIAL") {
        scrollToTop();
      } else {
        closeDrawers();
      }
    },
    [closeDrawers, scrollToModelSetup, scrollToTop]
  );

  return (
    <div
      ref={wrapperRef}
      onMouseLeave={() => {
        setHoveredCol(null);
        setPinnedCol(null);
      }}
    >
      {/* Compact TOTEME-style white hover curtain: damped slow-in ease-in-out curve */}
      <div
        aria-hidden="true"
        data-curtain-open={isCurtainOpen ? "true" : "false"}
        style={{
          clipPath: isCurtainOpen ? "inset(0 0 0% 0)" : "inset(0 0 100% 0)",
        }}
        className={`fixed inset-x-0 top-0 z-[39] h-[148px] border-b border-[#E5E5E5] bg-white motion-reduce:transition-none ${
          isCurtainOpen
            ? "pointer-events-auto transition-[clip-path] duration-[380ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
            : "pointer-events-none transition-[clip-path] delay-[40ms] duration-[300ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
        }`}
      />

      <header
        ref={headerRef}
        aria-label="Primary navigation"
        data-nav-state="expanded"
        className="pointer-events-none fixed inset-x-0 top-0 z-40 px-5 pt-4 pb-4 text-white mix-blend-difference md:px-7 md:pt-5"
      >
        <div className="grid grid-cols-2 items-start gap-y-4 md:grid-cols-6">
          {/* Column 1: KOVA Wordmark */}
          <div className="flex items-start">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="pointer-events-auto inline-flex text-white transition-opacity hover:opacity-60 focus:outline-none focus-visible:opacity-60"
              aria-label="KOVA"
            >
              <KovaWordmark className="h-[24px] w-auto md:h-[26px]" />
            </a>
          </div>

          {/* Columns 2–5: Unified Morphing Columns */}
          {MORPH_COLUMNS.map((col) => (
            <TopNavColumn
              key={col.id}
              column={col}
              isParentMode={isParentMode}
              isDrawerOpen={activeDrawerCol === col.id}
              mobileMenuOpen={mobileMenuOpen}
              onHover={() => setHoveredCol(col.id)}
              onTogglePin={() =>
                setPinnedCol((prev) => (prev === col.id ? null : col.id))
              }
              onSelect={handleNavClick}
              registerHeroItem={(idx, el) => {
                if (!heroItemRefs.current[col.id]) {
                  heroItemRefs.current[col.id] = [];
                }
                heroItemRefs.current[col.id][idx] = el;
              }}
              registerParentButton={(el) => {
                parentBtnRefs.current[col.id] = el;
              }}
            />
          ))}

          {/* Column 6: VAULT (0) & SEARCH */}
          <TopNavUtilityColumn
            isParentMode={isParentMode}
            isDrawerOpen={isRightDrawerOpen}
            mobileMenuOpen={mobileMenuOpen}
            onHover={() => setHoveredCol("right")}
            onTogglePin={() =>
              setPinnedCol((prev) => (prev === "right" ? null : "right"))
            }
            onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
            onSelect={handleNavClick}
            registerHeroSearch={(el) => {
              rightSearchRef.current = el;
            }}
          />
        </div>
      </header>
    </div>
  );
}
