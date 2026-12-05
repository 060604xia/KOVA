"use client";

import React, { useEffect, useRef } from "react";

export function StatementParallax() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;

    const updateParallax = () => {
      const section = sectionRef.current;
      const bg = bgRef.current;
      if (!section || !bg) return;

      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // Progress from -1 (below viewport) to +1 (above viewport)
      const centerDelta = (rect.top + rect.height / 2 - vh / 2) / vh;
      // Clamp subtle travel within the extra 36% image height (+/- 72px)
      const maxShift = Math.min(84, rect.height * 0.14);
      const translateY = Math.max(
        -maxShift,
        Math.min(maxShift, -centerDelta * maxShift * 1.35)
      );

      bg.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0)`;
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateParallax);
    };

    updateParallax();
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
      ref={sectionRef}
      aria-label="AI Styling & Privacy Statement"
      className="relative h-[68vh] min-h-[460px] max-h-[680px] w-full overflow-hidden bg-[#161616]"
    >
      {/* Moving Parallax Background Layer (36% taller than window for seamless travel) */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="pointer-events-none absolute -top-[18%] left-0 h-[136%] w-full will-change-transform"
      >
        <img
          src="/images/statement-bg.jpg"
          alt=""
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* Subtle Uniform Scrim for Effortless White Sans Legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-black/28"
      />

      {/* Centered Fixed Editorial Statement (Sans-Serif First Pass) */}
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 text-center text-white md:px-12">
        <h2 className="font-sans text-[22px] font-light tracking-[0.04em] text-white md:text-[28px]">
          AI Styling Notice
        </h2>

        <p className="mt-5 max-w-[650px] font-sans text-[13px] leading-[1.85] font-light tracking-[0.015em] text-white/90 md:text-[14px]">
          Virtual try-on renders on KOVA are AI-generated visual previews created
          to explore silhouette, proportion, and styling combinations. Actual
          garment drape, fabric texture, and sizing may vary from the rendered
          image, and final fit should always be verified against original garment
          specifications. Preset studio models require no personal imagery; if
          you choose to upload a photo, it is processed solely for your active
          fitting session and never added to our public archive.
        </p>

        <button
          type="button"
          className="mt-8 font-sans text-[10px] tracking-[0.22em] text-white/85 uppercase transition-opacity hover:opacity-55"
        >
          [ FIT &amp; PRIVACY DETAILS ]
        </button>
      </div>
    </section>
  );
}
