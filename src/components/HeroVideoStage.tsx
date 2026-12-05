"use client";

import React, { useEffect, useLayoutEffect, useRef } from "react";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function HeroVideoStage() {
  const mediaLayerRef = useRef<HTMLDivElement | null>(null);

  useIsomorphicLayoutEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;

    const update = () => {
      const vh = window.innerHeight || 1;
      const scrollY = window.scrollY;
      // Progress 0 -> 1 as Layer 2 rises to cover the hero
      const p = Math.max(0, Math.min(1, scrollY / vh));

      if (mediaLayerRef.current) {
        // Video drifts upward at ~0.32x scroll speed right into the transparent top menu area
        const driftY = -p * vh * 0.32;
        mediaLayerRef.current.style.transform = `translate3d(0, ${driftY.toFixed(
          2
        )}px, 0)`;
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      aria-label="Tutorial Video"
      className="sticky top-0 z-0 h-screen w-full overflow-hidden bg-white"
    >
      {/* Starts cleanly below the transparent menu, then drifts upward behind it on scroll */}
      <div
        ref={mediaLayerRef}
        className="relative mt-[84px] h-[calc(100vh-84px)] w-full overflow-hidden bg-[#F4F4F4] will-change-transform md:mt-[108px] md:h-[calc(100vh-108px)]"
      >
        <video
          src="/videos/tutorial.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover object-top"
        />

        {/* Restrained Bottom Editorial Caption */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col justify-between gap-2 px-5 py-5 text-white mix-blend-difference sm:flex-row sm:items-end md:px-7 md:py-6">
          <div>
            <p className="text-[11px] tracking-[0.12em] uppercase">
              HOW KOVA WORKS
            </p>
            <p className="text-[11px] tracking-[0.12em] opacity-80 uppercase">
              VIRTUAL FITTING ATELIER
            </p>
          </div>
          <div className="text-left sm:text-right">
            <p className="font-serif text-[13px] italic opacity-90">
              Select a model, layer garments, compose your look.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
