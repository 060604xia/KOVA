"use client";

import React from "react";
import { useRouter } from "next/navigation";
import {
  AVAILABLE_LOOK_ASSETS,
  CURATED_LOOKS,
  type CuratedLook,
} from "@/data/curatedLooks";

export function CuratedLooksSection() {
  const router = useRouter();

  const handleShopLook = (look: CuratedLook) => {
    try {
      sessionStorage.setItem(
        "kova:active-model",
        JSON.stringify({
          mode: "presets",
          body: look.model.body,
          hair: look.model.hair,
          hairColor: look.model.hairColor,
        })
      );
      sessionStorage.setItem("kova:active-look", JSON.stringify(look));
    } catch {
      // Ignore storage errors in restricted environments
    }

    router.push(`/shop?look=${look.id}&category=${look.category}`);
  };

  return (
    <section
      id="curated-looks"
      aria-label="Curated Editorial Looks"
      className="w-full bg-white pt-16 md:pt-24"
    >
      {/* Restrained Full-Width Editorial Header Aligned with TopNav Edges */}
      <div className="flex flex-col justify-between gap-4 px-5 pb-10 md:flex-row md:items-end md:px-7 md:pb-12">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.18em] text-[#525252] uppercase">
            EDITORIAL INDEX &nbsp;/&nbsp; SHOP THE LOOK
          </p>
          <h2 className="mt-2 font-sans text-[28px] leading-[1.06] font-bold tracking-[-0.03em] text-[#0A0A0A] uppercase md:text-[36px]">
            COMPLETE OUTFIT COMPOSITIONS
          </h2>
        </div>
        <p className="max-w-[380px] font-sans text-[12px] leading-[1.75] text-[#525252] md:text-right">
          Select any campaign frame to inspect its featured pieces and load the
          matching silhouette onto your fitting stage.
        </p>
      </div>

      {/* True Full-Bleed 50/50 Checkerboard (Left -> Right -> Left, Zero Arbitrary Gaps) */}
      <div className="w-full">
        {CURATED_LOOKS.map((look) => {
          const hasAsset = AVAILABLE_LOOK_ASSETS.has(look.assetKey);
          const isImageLeft = look.imageSide === "left";

          return (
            <article
              key={look.id}
              data-look-card={look.id}
              data-image-side={look.imageSide}
              className="grid w-full grid-cols-1 items-stretch lg:grid-cols-2"
            >
              {/* Exact 50% Full-Bleed Editorial Portrait */}
              <div
                className={
                  isImageLeft
                    ? "order-1 lg:order-1"
                    : "order-1 lg:order-2"
                }
              >
                <button
                  type="button"
                  onClick={() => handleShopLook(look)}
                  aria-label={`${look.title} — ${look.ctaLabel}`}
                  className="group relative block aspect-[3/4] w-full overflow-hidden bg-[#F2F2F2] text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#0A0A0A]"
                >
                  {hasAsset && look.mediaType === "image" ? (
                    <img
                      src={look.assetPath}
                      alt={`Look ${look.index} — ${look.title}`}
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:scale-[1.02]"
                    />
                  ) : hasAsset && look.mediaType === "video-still" ? (
                    <video
                      src={look.assetPath}
                      muted
                      playsInline
                      preload="metadata"
                      aria-label={`Look ${look.index} — ${look.title}`}
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between p-8">
                      <span className="text-[10px] tracking-[0.18em] text-[#737373] uppercase">
                        LOOK {look.index}
                      </span>
                      <p className="text-center font-serif text-[24px] font-light text-[#0A0A0A]">
                        {look.title}
                      </p>
                      <span className="text-[10px] tracking-[0.16em] text-[#8A8A8A] uppercase">
                        3 : 4 EDITORIAL FRAME
                      </span>
                    </div>
                  )}
                </button>
              </div>

              {/* Exact 50% Pure White Room + Top-Docked Sticky Copy */}
              <div
                className={`flex flex-col bg-white px-5 py-12 md:px-10 lg:px-16 lg:py-16 xl:px-24 ${
                  isImageLeft
                    ? "order-2 lg:order-2"
                    : "order-2 lg:order-1"
                }`}
              >
                <div
                  data-sticky-copy={look.id}
                  className="max-w-[420px] lg:sticky lg:top-[96px]"
                >
                  <p className="text-[10px] font-semibold tracking-[0.18em] text-[#525252] uppercase">
                    {look.seasonTag}
                  </p>

                  <h3 className="mt-3 font-serif text-[28px] leading-[1.15] font-light tracking-[-0.015em] text-[#0A0A0A] md:text-[36px]">
                    {look.title}
                  </h3>

                  <p className="mt-4 font-sans text-[13px] leading-[1.85] text-[#525252]">
                    {look.editorialCopy}
                  </p>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() => handleShopLook(look)}
                      className="text-[10px] font-semibold tracking-[0.18em] text-[#0A0A0A] uppercase transition-opacity hover:opacity-55 focus:outline-none focus-visible:opacity-55"
                    >
                      {look.ctaLabel}
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
