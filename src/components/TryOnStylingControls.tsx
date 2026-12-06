"use client";

import React from "react";
import Link from "next/link";
import { MODEL_PRESETS, type BodyTypeKey } from "@/data/modelPresets";
import type { ShopProduct } from "@/data/shopCatalog";

interface ModelAndSizeSelectorsProps {
  body: BodyTypeKey;
  onChangeBody: (body: BodyTypeKey) => void;
  sizes: string[];
  selectedSize: string;
  onChangeSize: (size: string) => void;
}

export function ModelAndSizeSelectors({
  body,
  onChangeBody,
  sizes,
  selectedSize,
  onChangeSize,
}: ModelAndSizeSelectorsProps) {
  return (
    <>
      <div className="mt-5">
        <p className="text-[10px] tracking-[0.18em] text-[#8A8A8A] uppercase">
          REFERENCE MODEL
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {MODEL_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => onChangeBody(preset.id)}
              className={`min-w-[82px] border px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] uppercase transition-colors ${
                body === preset.id
                  ? "border-[#0A0A0A] bg-[#0A0A0A] text-white"
                  : "border-[#E5E5E5] bg-white text-[#0A0A0A] hover:border-[#0A0A0A]"
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <p className="text-[10px] tracking-[0.18em] text-[#8A8A8A] uppercase">
          SIZE
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {sizes.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => onChangeSize(size)}
              className={`min-w-[44px] border px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] uppercase transition-colors ${
                selectedSize === size
                  ? "border-[#0A0A0A] bg-[#0A0A0A] text-white"
                  : "border-[#E5E5E5] bg-white text-[#0A0A0A] hover:border-[#0A0A0A]"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

interface TryOnStylingControlsProps {
  recommendedPairings: ShopProduct[];
  pairedItem: ShopProduct | null;
  onTogglePair: (item: ShopProduct | null) => void;
  accents: ShopProduct[];
  accentIds: string[];
  onToggleAccent: (id: string) => void;
}

export function TryOnStylingControls({
  recommendedPairings,
  pairedItem,
  onTogglePair,
  accents,
  accentIds,
  onToggleAccent,
}: TryOnStylingControlsProps) {
  return (
    <>
      {/* 2-Step Garment Pairing (Proposal #10) */}
      {recommendedPairings.length > 0 && (
        <div className="mt-6">
          <p className="text-[10px] tracking-[0.18em] text-[#8A8A8A] uppercase">
            PAIR WITH · 2-STEP OUTFIT
          </p>
          <div className="mt-2 space-y-2">
            {recommendedPairings.map((item) => {
              const isPaired = pairedItem?.id === item.id;
              return (
                <div
                  key={item.id}
                  className="flex items-baseline justify-between gap-4"
                >
                  <Link
                    href={`/shop/${item.id}`}
                    className="text-[12px] font-medium text-[#0A0A0A] transition-opacity hover:opacity-55"
                  >
                    {item.name}
                    <span className="ml-2 font-normal text-[#8A8A8A]">
                      {item.price}
                    </span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => onTogglePair(isPaired ? null : item)}
                    className={`shrink-0 text-[10px] tracking-[0.16em] uppercase transition-opacity ${
                      isPaired
                        ? "font-semibold text-[#0A0A0A]"
                        : "text-[#8A8A8A] hover:text-[#0A0A0A]"
                    }`}
                  >
                    {isPaired ? "PAIRED ×" : "+ ADD TO LOOK"}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Layer 02 Zero-API Styling Accents (Proposal #11) */}
      <div className="mt-5">
        <p className="text-[10px] tracking-[0.18em] text-[#8A8A8A] uppercase">
          STYLED WITH · ZERO-API ACCENTS
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {accents.map((acc) => {
            const active = accentIds.includes(acc.id);
            return (
              <button
                key={acc.id}
                type="button"
                onClick={() => onToggleAccent(acc.id)}
                className={`border px-3 py-1.5 text-[10px] tracking-[0.12em] uppercase transition-colors ${
                  active
                    ? "border-[#0A0A0A] bg-[#0A0A0A] text-white"
                    : "border-[#E5E5E5] bg-white text-[#525252] hover:border-[#0A0A0A] hover:text-[#0A0A0A]"
                }`}
              >
                {acc.slot ?? acc.name}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-5 text-[11px] leading-[1.6] text-[#8A8A8A]">
        AI styling preview — silhouette and proportion guide only. Fit and
        sizing may vary; verify measurements against original garment
        specifications.
      </p>
    </>
  );
}
