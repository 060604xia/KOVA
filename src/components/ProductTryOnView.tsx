"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AVAILABLE_MODEL_ASSETS,
  DEFAULT_STUDIO_PREVIEW_PATH,
  MODEL_PRESETS,
  type BodyTypeKey,
  getModelAssetKey,
  getModelAssetPath,
} from "@/data/modelPresets";
import type { ShopProduct } from "@/data/shopCatalog";
import {
  getRecommendedPairings,
  getStylingAccents,
  saveLookRecipeToVault,
} from "@/data/tryOnRegistry";
import { TryOnStageCanvas } from "./TryOnStageCanvas";
import {
  ModelAndSizeSelectors,
  TryOnStylingControls,
} from "./TryOnStylingControls";

interface ProductTryOnViewProps {
  product: ShopProduct;
}

interface TryOnSnapshot {
  src: string | null;
  source: "idle" | "cached" | "demo-preview";
  pairedId: string | null;
}

export function ProductTryOnView({ product }: ProductTryOnViewProps) {
  const [body, setBody] = useState<BodyTypeKey>("slim");
  const [selectedSize, setSelectedSize] = useState(
    product.sizes[0] ?? "ONE SIZE"
  );
  const [pairedItem, setPairedItem] = useState<ShopProduct | null>(null);
  const [accentIds, setAccentIds] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [tryOnSrc, setTryOnSrc] = useState<string | null>(null);
  const [tryOnSource, setTryOnSource] = useState<
    "idle" | "cached" | "demo-preview"
  >("idle");
  const [prevSnapshot, setPrevSnapshot] = useState<TryOnSnapshot | null>(null);
  const [statusNote, setStatusNote] = useState<string | null>(null);
  const [savedFeedback, setSavedFeedback] = useState(false);

  const recommendedPairings = useMemo(
    () => getRecommendedPairings(product),
    [product]
  );
  const accents = useMemo(() => getStylingAccents(), []);

  // Hydrate active reference model selected on Home
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("kova:active-model");
      if (!raw) return;
      const parsed = JSON.parse(raw) as { body?: BodyTypeKey };
      if (
        parsed.body === "slim" ||
        parsed.body === "athletic" ||
        parsed.body === "curvy"
      ) {
        setBody(parsed.body);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const modelKey = getModelAssetKey(body, "slick", "black");
  const baseModelSrc = AVAILABLE_MODEL_ASSETS.has(modelKey)
    ? getModelAssetPath(body, "slick", "black")
    : DEFAULT_STUDIO_PREVIEW_PATH;
  const activePreset =
    MODEL_PRESETS.find((p) => p.id === body) ?? MODEL_PRESETS[0];
  const baseModelLabel = `${activePreset.label} · SLICK · JET BLACK`;

  const attachedAccents = useMemo(
    () => accents.filter((a) => accentIds.includes(a.id)),
    [accentIds, accents]
  );

  const handleRunTryOn = async (targetPaired: ShopProduct | null = pairedItem) => {
    setPrevSnapshot({
      src: tryOnSrc,
      source: tryOnSource,
      pairedId: pairedItem?.id ?? null,
    });
    setIsGenerating(true);
    setStatusNote(null);

    // Smoothly bring Frame 02 (Virtual Try-On Stage) into full view
    document
      .getElementById("tryon-frame")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });

    try {
      const res = await fetch("/api/try-on", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          modelKey,
          productId: product.id,
          pairedProductId: targetPaired?.id ?? null,
        }),
      });
      const data = (await res.json()) as {
        source?: "cached" | "demo-preview";
        imageUrl?: string | null;
        note?: string;
      };

      const nextUrl = data.imageUrl ?? product.imageSrc ?? baseModelSrc;
      setTryOnSrc(nextUrl);
      setTryOnSource(data.source === "cached" ? "cached" : "demo-preview");
      setStatusNote(
        data.source === "cached"
          ? "Ready to view — cached studio try-on render loaded."
          : "Demo preview active — showing curated studio preview (live AI try-on is disabled in Demo v1)."
      );
    } catch {
      setStatusNote("Unable to reach try-on service. Please retry.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleUndo = () => {
    if (!prevSnapshot) return;
    setTryOnSrc(prevSnapshot.src);
    setTryOnSource(prevSnapshot.source);
    const restoredPair =
      recommendedPairings.find((p) => p.id === prevSnapshot.pairedId) ?? null;
    setPairedItem(restoredPair);
    setPrevSnapshot(null);
    setStatusNote("Restored previous look state.");
  };

  const toggleAccent = (id: string) => {
    setAccentIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setSavedFeedback(false);
  };

  const handleSaveLook = () => {
    const saved = saveLookRecipeToVault({
      modelKey,
      modelLabel: baseModelLabel,
      size: selectedSize,
      product,
      pairedItem,
      accents: attachedAccents,
    });
    if (saved) setSavedFeedback(true);
  };

  return (
    <main className="w-full bg-white">
      <div className="grid w-full grid-cols-1 items-stretch lg:grid-cols-2">
        {/* Left 50%: Full-Bleed Vertical Dual-Frame Stack (Frame 01 Garment -> Frame 02 Try-On) */}
        <TryOnStageCanvas
          product={product}
          baseModelSrc={baseModelSrc}
          baseModelLabel={baseModelLabel}
          tryOnResultSrc={tryOnSrc}
          isGenerating={isGenerating}
          attachedAccentCount={attachedAccents.length}
        />

        {/* Right 50%: Sticky Editorial Product, Model & 2-Step Pairing Column */}
        <div className="flex flex-col px-5 pt-12 pb-16 md:px-10 lg:px-16 lg:pt-20 lg:pb-12 xl:px-24">
          <div className="max-w-[460px] lg:sticky lg:top-[84px]">
            {/* Breadcrumb */}
            <div className="flex items-center justify-between text-[10px] tracking-[0.16em] text-[#8A8A8A] uppercase">
              <Link
                href="/shop"
                className="text-[#0A0A0A] transition-opacity hover:opacity-55"
              >
                ← BACK TO SHOP
              </Link>
              <span>
                {product.category} &nbsp;/&nbsp; {product.code}
              </span>
            </div>

            {/* Title & Price */}
            <div className="mt-5 flex items-baseline justify-between gap-4">
              <h1 className="font-serif text-[28px] leading-[1.12] font-light tracking-[-0.015em] text-[#0A0A0A] md:text-[32px]">
                {product.name}
              </h1>
              <span className="shrink-0 font-sans text-[14px] font-medium text-[#0A0A0A]">
                {product.price}
              </span>
            </div>

            <p className="mt-1.5 text-[10px] tracking-[0.16em] text-[#8A8A8A] uppercase">
              {product.material} &nbsp;·&nbsp; {product.vtonLayer}
            </p>

            {/* Pure Editorial Narrative (Zero Dense Tables) */}
            <p className="mt-4 font-sans text-[13px] leading-[1.75] text-[#525252]">
              {product.editorialNote}
            </p>
            <p className="mt-2 font-sans text-[12px] leading-[1.65] text-[#737373]">
              {product.fitNote}
            </p>

            <ModelAndSizeSelectors
              body={body}
              onChangeBody={setBody}
              sizes={product.sizes}
              selectedSize={selectedSize}
              onChangeSize={setSelectedSize}
            />

            {/* Primary Try-On & Save CTAs */}
            <div className="mt-6 flex flex-col gap-2">
              <button
                type="button"
                disabled={isGenerating}
                onClick={() => handleRunTryOn(pairedItem)}
                className="h-10 w-full bg-[#0A0A0A] text-[10px] font-semibold tracking-[0.18em] text-white uppercase transition-opacity hover:opacity-85 disabled:opacity-50"
              >
                {isGenerating
                  ? "PREPARING TRY-ON…"
                  : tryOnSrc
                  ? "REFRESH VIRTUAL TRY-ON"
                  : "TRY ON THIS PIECE"}
              </button>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleSaveLook}
                  className="h-10 flex-1 border border-[#0A0A0A] bg-white text-[10px] font-semibold tracking-[0.18em] text-[#0A0A0A] uppercase transition-colors hover:bg-[#0A0A0A] hover:text-white"
                >
                  {savedFeedback ? "SAVED IN VAULT" : "SAVE LOOK TO VAULT"}
                </button>

                {prevSnapshot && (
                  <button
                    type="button"
                    onClick={handleUndo}
                    className="h-10 border border-[#E5E5E5] bg-white px-4 text-[10px] font-semibold tracking-[0.16em] text-[#525252] uppercase transition-colors hover:border-[#0A0A0A] hover:text-[#0A0A0A]"
                  >
                    UNDO
                  </button>
                )}
              </div>
            </div>

            {statusNote && (
              <p className="mt-3 text-[11px] leading-[1.6] text-[#525252]">
                {statusNote}
              </p>
            )}

            <TryOnStylingControls
              recommendedPairings={recommendedPairings}
              pairedItem={pairedItem}
              onTogglePair={(next) => {
                setPairedItem(next);
                setSavedFeedback(false);
              }}
              accents={accents}
              accentIds={accentIds}
              onToggleAccent={toggleAccent}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
