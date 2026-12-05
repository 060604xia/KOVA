"use client";

import React, { useEffect, useRef, useState } from "react";
import { PrivacyDetailsModal } from "./PrivacyDetailsModal";

export function StatementParallax() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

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
      const centerDelta = (rect.top + rect.height / 2 - vh / 2) / vh;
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

  // Allow footer button to open the same Privacy Details modal cleanly
  useEffect(() => {
    const onOpenPrivacy = () => setDetailsOpen(true);
    window.addEventListener("kova:open-privacy", onOpenPrivacy);
    return () => window.removeEventListener("kova:open-privacy", onOpenPrivacy);
  }, []);

  return (
    <>
      <section
        id="privacy-notice"
        ref={sectionRef}
        aria-label="Privacy by Design Statement"
        className="relative h-[68vh] min-h-[460px] max-h-[680px] w-full overflow-hidden bg-[#161616]"
      >
        {/* Moving Parallax Background Layer */}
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

        {/* Subtle Uniform Scrim for Crisp White Legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-black/28"
        />

        {/* Centered Brand Philosophy Statement */}
        <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 text-center text-white md:px-12">
          <p className="text-[10px] tracking-[0.24em] text-white/70 uppercase">
            KOVA PHILOSOPHY
          </p>

          <h2 className="mt-3 font-serif text-[28px] font-light tracking-[-0.01em] text-white md:text-[36px]">
            Privacy by Design
          </h2>

          <p className="mt-5 max-w-[640px] font-sans text-[13px] leading-[1.85] font-light tracking-[0.015em] text-white/90 md:text-[14px]">
            Full-body virtual fitting without surrendering personal imagery.
            Explore silhouette, drape, and layering on calibrated studio
            models—or upload a photograph that remains strictly within your
            active session, never added to any public archive. Renders serve as
            AI styling previews; always verify final fit against original
            garment measurements.
          </p>

          <button
            type="button"
            onClick={() => setDetailsOpen(true)}
            className="mt-8 font-sans text-[10px] tracking-[0.22em] text-white/85 uppercase transition-opacity hover:opacity-55 focus:outline-none focus-visible:underline focus-visible:underline-offset-4"
          >
            [ FIT &amp; PRIVACY DETAILS ]
          </button>
        </div>
      </section>

      <PrivacyDetailsModal
        isOpen={detailsOpen}
        onClose={() => setDetailsOpen(false)}
      />
    </>
  );
}
