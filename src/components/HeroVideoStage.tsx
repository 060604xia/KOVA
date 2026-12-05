"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function HeroVideoStage() {
  const mediaLayerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  useIsomorphicLayoutEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      if (videoRef.current) {
        videoRef.current.pause();
      }
      setIsPaused(true);
      return;
    }

    let rafId = 0;

    const update = () => {
      const vh = window.innerHeight || 1;
      const scrollY = window.scrollY;
      const p = Math.max(0, Math.min(1, scrollY / vh));

      if (mediaLayerRef.current) {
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

  const handleTogglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {
        // Ignore browser autoplay restrictions when resuming
      });
      setIsPaused(false);
    } else {
      video.pause();
      setIsPaused(true);
    }
  };

  const handleStartFitting = () => {
    window.dispatchEvent(
      new CustomEvent("kova:model-mode", { detail: { mode: "presets" } })
    );
    const section = document.getElementById("model-setup");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    window.setTimeout(() => {
      document
        .getElementById("model-setup-heading")
        ?.focus({ preventScroll: true });
    }, 450);
  };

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
          ref={videoRef}
          src="/videos/tutorial.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover object-top"
        />

        {/* Restrained Bottom Editorial Caption & Controls (inherits dynamic mix-blend-difference) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col justify-between gap-3 px-5 py-5 text-white mix-blend-difference sm:flex-row sm:items-end md:px-7 md:py-6">
          <div className="flex flex-col items-start gap-1">
            <div className="flex items-center gap-4">
              <p className="text-[11px] tracking-[0.12em] uppercase">
                HOW KOVA WORKS
              </p>
              <button
                type="button"
                onClick={handleTogglePlayback}
                aria-pressed={isPaused}
                className="pointer-events-auto text-[10px] tracking-[0.16em] text-white uppercase opacity-75 transition-opacity hover:opacity-100 focus:outline-none focus-visible:underline focus-visible:underline-offset-4"
              >
                {isPaused ? "[ PLAY ]" : "[ PAUSE ]"}
              </button>
            </div>
            <p className="text-[11px] tracking-[0.12em] opacity-80 uppercase">
              VIRTUAL FITTING ATELIER
            </p>
          </div>

          <div className="flex flex-col items-start gap-1.5 sm:items-end">
            <p className="font-serif text-[13px] italic opacity-90">
              Select a model, layer garments, compose your look.
            </p>
            <button
              type="button"
              onClick={handleStartFitting}
              className="pointer-events-auto text-[10px] font-medium tracking-[0.18em] text-white uppercase transition-opacity hover:opacity-60 focus:outline-none focus-visible:underline focus-visible:underline-offset-4"
            >
              START FITTING ↓
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
