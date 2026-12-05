"use client";

import React from "react";
import { CATEGORIES, CategoryKey, WIREFRAME_CATALOG } from "@/data/wireframeData";

interface CatalogPanelProps {
  activeCategory: CategoryKey;
  onOpenVault: () => void;
}

export function CatalogPanel({ activeCategory, onOpenVault }: CatalogPanelProps) {
  const meta = CATEGORIES.find((c) => c.key === activeCategory) ?? CATEGORIES[0];
  const items = WIREFRAME_CATALOG[activeCategory];
  const isAccessory = activeCategory === "accessories";

  return (
    <aside
      aria-label="Garment and Accessory Catalog"
      className="flex flex-col justify-between border-t border-[#E5E5E5] bg-white lg:border-t-0 lg:border-l"
    >
      {/* Top Category Editorial Header */}
      <div className="border-b border-[#E5E5E5] px-5 py-6 md:px-8">
        <div className="flex items-baseline justify-between">
          <p className="text-[10px] tracking-[0.2em] text-[#8A8A8A] uppercase">
            {isAccessory
              ? "LAYER 02 — ZERO-API STYLING ACCENTS"
              : "LAYER 01 — CORE GARMENT CHAINING"}
          </p>
          <span className="text-[10px] tracking-[0.16em] text-[#8A8A8A] uppercase">
            {String(meta.count).padStart(2, "0")} PIECES
          </span>
        </div>

        <div className="mt-2 flex items-baseline justify-between">
          <h2 className="font-serif text-[28px] leading-none font-light tracking-[-0.02em] text-[#0A0A0A]">
            {meta.editorialTitle}
          </h2>
          <span className="font-serif text-[13px] italic text-[#737373]">
            {isAccessory ? "Studio still-life slots" : "2-step VTON compatible"}
          </span>
        </div>
      </div>

      {/* Wireframe Catalog Grid */}
      <div className="flex-1 px-5 py-6 md:px-8">
        <div className="grid grid-cols-2 gap-x-5 gap-y-7">
          {items.map((item, idx) => {
            const isSampleSelected = idx === 0;
            return (
              <article key={item.id} className="group cursor-pointer">
                {/* Wireframe Image Placeholder */}
                <div
                  className={`relative flex flex-col justify-between border p-3 transition-colors ${
                    item.aspect === "1:1" ? "aspect-square" : "aspect-[4/5]"
                  } ${
                    isSampleSelected
                      ? "border-[#0A0A0A] bg-[#F3F3F3]"
                      : "border-[#E5E5E5] bg-[#F7F7F7] group-hover:border-[#0A0A0A]"
                  }`}
                >
                  <div className="flex items-center justify-between text-[9px] tracking-[0.16em] text-[#8A8A8A] uppercase">
                    <span>{item.code}</span>
                    {isSampleSelected && (
                      <span className="text-[#0A0A0A]">ACTIVE</span>
                    )}
                  </div>

                  <div className="flex flex-1 items-center justify-center">
                    <span className="text-[10px] tracking-[0.18em] text-[#A3A3A3] uppercase">
                      {item.aspect} STUDIO
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[9px] tracking-[0.14em] text-[#8A8A8A] uppercase">
                    <span>{item.slot ? item.slot : "GARMENT"}</span>
                    <span>CACHED</span>
                  </div>
                </div>

                {/* Editorial Typography Caption */}
                <div className="mt-2.5">
                  <h3 className="font-serif text-[15px] leading-snug font-normal text-[#0A0A0A]">
                    {item.name}
                  </h3>
                  <p className="mt-0.5 text-[10px] tracking-[0.12em] text-[#737373] uppercase">
                    {item.subtitle}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Bottom Pinned Active Look Recipe Bar */}
      <div className="border-t border-[#E5E5E5] bg-[#FAFAFA] px-5 py-4 md:px-8">
        <div className="flex items-center justify-between text-[10px] tracking-[0.18em] text-[#737373] uppercase">
          <span>ACTIVE LOOK RECIPE</span>
          <span>2-STEP CHAIN READY</span>
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
          <p className="font-serif text-[14px] text-[#0A0A0A]">
            ARC-01 <span className="text-[#8A8A8A]">+</span> BOT-01{" "}
            <span className="text-[#8A8A8A]">·</span>{" "}
            <span className="italic text-[#525252]">3 accents attached</span>
          </p>
          <button
            type="button"
            onClick={onOpenVault}
            className="bg-[#0A0A0A] px-4 py-2 text-[10px] tracking-[0.18em] text-white uppercase transition-opacity hover:opacity-80"
          >
            SAVE TO VAULT
          </button>
        </div>
      </div>
    </aside>
  );
}
