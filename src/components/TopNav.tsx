"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { KovaWordmark } from "./KovaWordmark";
import { MobileNavSheet, TopNavColumn, TopNavUtilityColumn } from "./TopNavColumn";
import type { ModelInputMode } from "@/data/modelPresets";
import {
  MORPH_COLUMNS,
  SHOP_NAV_ROUTES,
  type DrawerColumnId,
  applyNavTimeline,
  getScrollProgress,
} from "@/data/navConfig";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function TopNav() {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";

  const [isParentMode, setIsParentMode] = useState(!isHome);
  const [hoveredCol, setHoveredCol] = useState<DrawerColumnId | null>(null);
  const [pinnedCol, setPinnedCol] = useState<DrawerColumnId | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [vaultCount, setVaultCount] = useState(0);

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const heroItemRefs = useRef<Record<string, (HTMLButtonElement | null)[]>>({});
  const parentBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const rightSearchRef = useRef<HTMLButtonElement | null>(null);
  const parentModeRef = useRef(!isHome);
  const reducedMotionRef = useRef(false);

  const activeDrawerCol: DrawerColumnId | null = isParentMode
    ? hoveredCol ?? pinnedCol
    : null;
  const isCurtainOpen = activeDrawerCol !== null;
  const isRightDrawerOpen = activeDrawerCol === "right";

  const applyTimeline = useCallback((p: number) => {
    const nextParentMode = applyNavTimeline(p, {
      header: headerRef.current,
      heroItems: heroItemRefs.current,
      parentButtons: parentBtnRefs.current,
      rightSearch: rightSearchRef.current,
      reducedMotion: reducedMotionRef.current,
    });
    if (nextParentMode !== parentModeRef.current) {
      parentModeRef.current = nextParentMode;
      setIsParentMode(nextParentMode);
      if (!nextParentMode) {
        setHoveredCol(null);
        setPinnedCol(null);
      }
    }
  }, []);

  // Home (/): 1:1 scroll-scrubbed Hero -> parent bar; Sub-pages: locked compact single-row parent bar
  useIsomorphicLayoutEffect(() => {
    reducedMotionRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!isHome) {
      applyTimeline(1);
      return;
    }

    const syncScroll = () => {
      applyTimeline(getScrollProgress(window.scrollY));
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
  }, [applyTimeline, isHome]);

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
    const onVaultCount = (e: Event) => {
      const count = (e as CustomEvent<{ count: number }>).detail?.count;
      if (typeof count === "number") setVaultCount(count);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("kova:vault-count", onVaultCount);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("kova:vault-count", onVaultCount);
    };
  }, []);

  const closeDrawers = useCallback(() => {
    setHoveredCol(null);
    setPinnedCol(null);
    setMobileMenuOpen(false);
  }, []);

  const openVault = useCallback(() => {
    closeDrawers();
    window.dispatchEvent(new CustomEvent("kova:open-vault"));
  }, [closeDrawers]);

  const navigateModelSetup = useCallback(
    (mode: ModelInputMode) => {
      closeDrawers();
      if (!isHome) {
        try {
          sessionStorage.setItem("kova:pending-model-mode", mode);
        } catch {
          // Ignore storage restrictions
        }
        router.push("/#model-setup");
        return;
      }
      window.dispatchEvent(
        new CustomEvent("kova:model-mode", { detail: { mode } })
      );
      document
        .getElementById("model-setup")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [closeDrawers, isHome, router]
  );

  const handleNavClick = useCallback(
    (label: string) => {
      const shopRoute = SHOP_NAV_ROUTES[label];
      if (shopRoute) {
        closeDrawers();
        router.push(shopRoute);
        return;
      }

      if (label === "MODELS" || label === "STUDIO") {
        navigateModelSetup("presets");
      } else if (label === "UPLOAD") {
        navigateModelSetup("upload");
      } else if (label === "LOOKBOOK") {
        closeDrawers();
        if (isHome) {
          document
            .getElementById("curated-looks")
            ?.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          router.push("/#curated-looks");
        }
      } else if (label === "TUTORIAL") {
        closeDrawers();
        if (isHome) {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          router.push("/");
        }
      } else if (label === "ABOUT") {
        closeDrawers();
        window.dispatchEvent(new CustomEvent("kova:open-privacy"));
      } else if (label === "SEARCH") {
        closeDrawers();
        router.push("/shop");
      } else {
        closeDrawers();
      }
    },
    [closeDrawers, isHome, navigateModelSetup, router]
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
        className={`fixed inset-x-0 top-0 z-[39] hidden h-[148px] border-b border-[#E5E5E5] bg-white motion-reduce:transition-none md:block ${
          isCurtainOpen
            ? "pointer-events-auto transition-[clip-path] duration-[380ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
            : "pointer-events-none transition-[clip-path] delay-[40ms] duration-[300ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
        }`}
      />

      {/* Dedicated mobile index sheet (< 768px) */}
      <MobileNavSheet
        open={mobileMenuOpen}
        columns={MORPH_COLUMNS}
        onSelect={handleNavClick}
      />

      <header
        ref={headerRef}
        aria-label="Primary navigation"
        data-nav-state={isParentMode ? "collapsed" : "expanded"}
        className="pointer-events-none fixed inset-x-0 top-0 z-40 px-5 pt-4 pb-4 text-white mix-blend-difference md:px-7 md:pt-5"
      >
        <div className="grid grid-cols-2 items-start gap-y-4 md:grid-cols-6">
          {/* Column 1: KOVA Wordmark -> Home Route (/) */}
          <div className="flex items-start">
            <Link
              href="/"
              onClick={(e) => {
                closeDrawers();
                if (isHome) {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className="pointer-events-auto inline-flex text-white transition-opacity hover:opacity-60 focus:outline-none focus-visible:opacity-60"
              aria-label="KOVA — Home"
              title="Home"
            >
              <KovaWordmark className="h-[24px] w-auto md:h-[26px]" />
            </Link>
          </div>

          {/* Columns 2–5: Unified Morphing Columns */}
          {MORPH_COLUMNS.map((col) => (
            <TopNavColumn
              key={col.id}
              column={col}
              isParentMode={isParentMode}
              isDrawerOpen={activeDrawerCol === col.id}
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

          {/* Column 6: VAULT & SEARCH */}
          <TopNavUtilityColumn
            vaultCount={vaultCount}
            isParentMode={isParentMode}
            isDrawerOpen={isRightDrawerOpen}
            mobileMenuOpen={mobileMenuOpen}
            onHover={() => setHoveredCol("right")}
            onOpenVault={openVault}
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
