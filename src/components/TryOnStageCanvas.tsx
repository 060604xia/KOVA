"use client";

import React, { useRef, useState } from "react";
import type { ShopProduct } from "@/data/shopCatalog";
import {
  AVAILABLE_CATALOG_STILLS,
  getCatalogStillPath,
} from "@/data/tryOnRegistry";

interface TryOnStageCanvasProps {
  product: ShopProduct;
  baseModelSrc: string;
  baseModelLabel: string;
  tryOnResultSrc: string | null;
  isGenerating: boolean;
  attachedAccentCount: number;
}

export function TryOnStageCanvas({
  product,
  baseModelSrc,
  baseModelLabel,
  tryOnResultSrc,
  isGenerating,
  attachedAccentCount,
}: TryOnStageCanvasProps) {
  const [splitPercent, setSplitPercent] = useState(50);
  const [showCompare, setShowCompare] = useState(true);
  const tryOnFrameRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const hasResult = Boolean(tryOnResultSrc);
  const hasFlatStill = AVAILABLE_CATALOG_STILLS.has(product.id);
  const garmentImage = hasFlatStill
    ? getCatalogStillPath(product.id)
    : product.imageSrc ?? null;

  const updateSplitFromClientX = (clientX: number) => {
    const rect = tryOnFrameRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPercent(Math.max(4, Math.min(96, Math.round(pct))));
  };

  return (
    <div className="flex w-full flex-col">
      {/* Frame 01: Full-Bleed Original Garment (Immediate visual match on entry, zero bottom bar) */}
      <div
        id="garment-frame"
        data-stage-frame="garment"
        className="relative h-[84vh] min-h-[600px] w-full overflow-hidden bg-[#F4F4F4] lg:h-screen"
      >
        {garmentImage ? (
          <img
            src={garmentImage}
            alt={`Original garment — ${product.name}`}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-10 text-center">
            <p className="text-[10px] tracking-[0.2em] text-[#8A8A8A] uppercase">
              {product.code} · ORIGINAL GARMENT
            </p>
            <p className="mt-3 font-serif text-[26px] font-light text-[#0A0A0A]">
              {product.name}
            </p>
            <p className="mt-2 text-[12px] text-[#737373]">
              {product.material}
            </p>
          </div>
        )}

        {/* Whisper-light transparent index cue (inherits mix-blend-difference, zero solid bar) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-5 py-5 text-[10px] tracking-[0.16em] text-white uppercase mix-blend-difference md:px-7">
          <span>01 / GARMENT</span>
          <button
            type="button"
            onClick={() =>
              document
                .getElementById("tryon-frame")
                ?.scrollIntoView({ behavior: "smooth", block: "start" })
            }
            className="pointer-events-auto text-white uppercase transition-opacity hover:opacity-55 focus:outline-none"
          >
            VIRTUAL TRY-ON ↓
          </button>
        </div>
      </div>

      {/* Frame 02: Full-Bleed Virtual Try-On & Before/After Stage (Flush 0px below Frame 01) */}
      <div
        id="tryon-frame"
        data-stage-frame="tryon"
        ref={tryOnFrameRef}
        onPointerMove={(e) => {
          if (draggingRef.current && hasResult && showCompare) {
            updateSplitFromClientX(e.clientX);
          }
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        onPointerLeave={() => {
          draggingRef.current = false;
        }}
        className="relative h-[84vh] min-h-[600px] w-full overflow-hidden bg-[#F2F2F2] select-none lg:h-screen"
      >
        {hasResult && tryOnResultSrc && showCompare ? (
          /* Interactive 1px Hairline Before / After Wipe */
          <div className="relative h-full w-full">
            <img
              src={tryOnResultSrc}
              alt={`AI styling preview — ${product.name} on ${baseModelLabel}`}
              className="h-full w-full object-cover object-top"
            />

            <div
              style={{
                clipPath: `inset(0 ${100 - splitPercent}% 0 0)`,
              }}
              className="pointer-events-none absolute inset-0"
            >
              <img
                src={baseModelSrc}
                alt={`Base studio model — ${baseModelLabel}`}
                className="h-full w-full object-cover object-top"
              />
            </div>

            {/* Draggable 1px Vertical Hairline Divider */}
            <div
              role="slider"
              tabIndex={0}
              aria-label="Compare base model and try-on preview"
              aria-valuemin={4}
              aria-valuemax={96}
              aria-valuenow={splitPercent}
              onPointerDown={(e) => {
                draggingRef.current = true;
                (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
                updateSplitFromClientX(e.clientX);
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft") {
                  e.preventDefault();
                  setSplitPercent((v) => Math.max(4, v - 5));
                } else if (e.key === "ArrowRight") {
                  e.preventDefault();
                  setSplitPercent((v) => Math.min(96, v + 5));
                }
              }}
              style={{ left: `${splitPercent}%` }}
              className="absolute top-0 bottom-0 z-20 w-8 -translate-x-1/2 cursor-ew-resize focus:outline-none"
            >
              <div className="mx-auto h-full w-[1px] bg-white/80 mix-blend-difference" />
              <div className="absolute top-1/2 left-1/2 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-[#0A0A0A] bg-white text-[10px] text-[#0A0A0A]">
                ↔
              </div>
            </div>
          </div>
        ) : (
          <img
            src={hasResult && tryOnResultSrc ? tryOnResultSrc : baseModelSrc}
            alt={
              hasResult
                ? `AI styling preview — ${product.name}`
                : `Reference model — ${baseModelLabel}`
            }
            className={`h-full w-full object-cover object-top transition-opacity duration-300 ${
              isGenerating ? "opacity-60" : "opacity-100"
            }`}
          />
        )}

        {/* Non-blocking status cue */}
        {isGenerating && (
          <div className="pointer-events-none absolute top-20 left-5 text-[10px] tracking-[0.18em] text-white uppercase mix-blend-difference md:left-7">
            PREPARING YOUR TRY-ON…
          </div>
        )}

        {/* Pure-Transparent Mix-Blend Bottom Micro-Controls (Zero White Strip) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-5 py-5 text-[10px] tracking-[0.16em] text-white uppercase mix-blend-difference md:px-7">
          <div className="flex items-center gap-5">
            <span>02 / {hasResult ? "AI TRY-ON" : baseModelLabel}</span>
            {hasResult && (
              <button
                type="button"
                onClick={() => setShowCompare((prev) => !prev)}
                className="pointer-events-auto text-white uppercase opacity-80 transition-opacity hover:opacity-100 focus:outline-none"
              >
                {showCompare ? "[ FULL PREVIEW ]" : "[ COMPARE ↔ ]"}
              </button>
            )}
          </div>

          <span>
            {attachedAccentCount > 0
              ? `+ ${attachedAccentCount} ACCENT${
                  attachedAccentCount > 1 ? "S" : ""
                }`
              : "FIT MAY VARY"}
          </span>
        </div>
      </div>
    </div>
  );
}
