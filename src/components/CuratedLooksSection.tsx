"use client";

import React, { useState } from "react";
import {
  AVAILABLE_LOOK_ASSETS,
  CURATED_LOOKS,
  type CuratedLook,
} from "@/data/curatedLooks";

export function CuratedLooksSection() {
  const [loadedLookId, setLoadedLookId] = useState<string | null>(null);

  const handleTryLook = (look: CuratedLook) => {
    setLoadedLookId(look.id);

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
      // Ignore storage errors in restricted browser contexts
    }

    window.dispatchEvent(
      new CustomEvent("kova:load-look", {
        detail: {
          body: look.model.body,
          hair: look.model.hair,
          hairColor: look.model.hairColor,
          lookTitle: `Look ${look.index} — ${look.title}`,
        },
      })
    );

    const setupEl = document.getElementById("model-setup");
    if (setupEl) {
      setupEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="curated-looks"
      aria-label="Curated Complete Looks"
      className="w-full border-t border-[#E5E5E5] bg-white px-5 py-20 md:px-7 md:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section Header: Restrained Editorial Index */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#E5E5E5] pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.18em] text-[#525252] uppercase">
              CURATED COMPOSITIONS &nbsp;/&nbsp; READY TO TRY
            </p>
            <h2 className="mt-2 font-sans text-[28px] leading-[1.06] font-bold tracking-[-0.03em] text-[#0A0A0A] uppercase md:text-[36px]">
              COMPLETE OUTFIT INDEX
            </h2>
          </div>
          <p className="max-w-[400px] font-sans text-[12px] leading-[1.75] text-[#525252] md:text-right">
            Pre-verified two-step garment combinations paired with studio
            accents. Load any composition directly onto its calibrated reference
            model at zero API cost.
          </p>
        </div>

        {/* Asymmetric Editorial Spread (Left Larger 7 cols, Right Offset 5 cols) */}
        <div className="mt-12 grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
          {CURATED_LOOKS.map((look, idx) => {
            const hasAsset = AVAILABLE_LOOK_ASSETS.has(look.assetKey);
            const isLoaded = loadedLookId === look.id;
            const colClass =
              idx === 0
                ? "lg:col-span-7"
                : "lg:col-span-5 lg:mt-20";

            return (
              <article key={look.id} className={`flex flex-col ${colClass}`}>
                {/* 3:4 Editorial Look Frame */}
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F2F2F2]">
                  {hasAsset ? (
                    <img
                      src={look.assetPath}
                      alt={`Look ${look.index} — ${look.title}`}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between p-6 md:p-8">
                      <div className="flex items-center justify-between text-[10px] tracking-[0.16em] text-[#737373] uppercase">
                        <span>LOOK {look.index}</span>
                        <span>3 : 4 COMPLETE RENDER</span>
                      </div>

                      <div className="mx-auto max-w-[320px] text-center">
                        <p className="text-[10px] tracking-[0.18em] text-[#737373] uppercase">
                          {look.seasonTag}
                        </p>
                        <p className="mt-3 font-serif text-[22px] leading-[1.25] font-light text-[#0A0A0A] md:text-[26px]">
                          {look.title}
                        </p>
                        <p className="mt-3 font-serif text-[13px] italic text-[#525252]">
                          {look.model.label}
                        </p>
                      </div>

                      <div className="flex items-center justify-between text-[10px] tracking-[0.14em] text-[#8A8A8A] uppercase">
                        <span>AI STYLING PREVIEW</span>
                        <span>READY TO VIEW</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Supply Family-inspired 1px Ruled 3-Row Recipe Spec Table */}
                <div className="mt-5 border-t border-[#E5E5E5]">
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#E5E5E5] py-3">
                    <span className="shrink-0 text-[10px] tracking-[0.16em] text-[#8A8A8A] uppercase">
                      TOP
                    </span>
                    <span className="text-right text-[12px] font-medium text-[#0A0A0A]">
                      {look.recipe.top}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#E5E5E5] py-3">
                    <span className="shrink-0 text-[10px] tracking-[0.16em] text-[#8A8A8A] uppercase">
                      BOTTOM
                    </span>
                    <span className="text-right text-[12px] font-medium text-[#0A0A0A]">
                      {look.recipe.bottom}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#E5E5E5] py-3">
                    <span className="shrink-0 text-[10px] tracking-[0.16em] text-[#8A8A8A] uppercase">
                      ACCENTS
                    </span>
                    <span className="text-right text-[12px] text-[#525252]">
                      {look.recipe.accents}
                    </span>
                  </div>
                </div>

                {/* Editorial Note & Action */}
                <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <p className="max-w-[360px] text-[12px] leading-[1.7] text-[#525252]">
                    {look.subtitle}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleTryLook(look)}
                    className="shrink-0 border-b border-[#0A0A0A] pb-1 text-[10px] font-semibold tracking-[0.18em] text-[#0A0A0A] uppercase transition-opacity hover:opacity-55 focus:outline-none focus-visible:opacity-55"
                  >
                    {isLoaded ? "LOOK LOADED ↑" : "TRY THIS LOOK →"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
