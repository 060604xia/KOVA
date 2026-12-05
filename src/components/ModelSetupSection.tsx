"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AVAILABLE_MODEL_ASSETS,
  BodyTypeKey,
  FilterDimensionKey,
  HAIR_COLOR_OPTIONS,
  HAIR_OPTIONS,
  HairColorKey,
  HairOptionKey,
  MODEL_PRESETS,
  ModelInputMode,
  getModelAssetKey,
  getModelAssetPath,
} from "@/data/modelPresets";

const MAX_FILE_BYTES = 4 * 1024 * 1024; // 4 MB
const ALLOWED_MIME = new Set(["image/jpeg", "image/png"]);

const FILTER_TABS: { key: FilterDimensionKey; label: string }[] = [
  { key: "hairColor", label: "HAIR COLOR" },
  { key: "hairstyle", label: "HAIRSTYLE" },
  { key: "body", label: "BODY" },
];

export function ModelSetupSection() {
  const [mode, setMode] = useState<ModelInputMode>("presets");
  const [activeFilter, setActiveFilter] =
    useState<FilterDimensionKey>("hairColor");
  const [selectedBody, setSelectedBody] = useState<BodyTypeKey>("slim");
  const [selectedHair, setSelectedHair] = useState<HairOptionKey>("slick");
  const [selectedHairColor, setSelectedHairColor] =
    useState<HairColorKey>("black");

  // Local photo upload state (browser-only preview, zero network upload)
  const [uploadedPreviewUrl, setUploadedPreviewUrl] = useState<string | null>(
    null
  );
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [uploadedFileSizeKb, setUploadedFileSizeKb] = useState<number | null>(
    null
  );
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [hasConsent, setHasConsent] = useState(false);
  const [proceedNotice, setProceedNotice] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Listen for TopNav quick-switch events ("MODELS" -> presets, "UPLOAD" -> upload)
  useEffect(() => {
    const handleSwitch = (event: Event) => {
      const custom = event as CustomEvent<{ mode: ModelInputMode }>;
      if (custom.detail?.mode) {
        setMode(custom.detail.mode);
      }
    };
    const handleLoadLook = (event: Event) => {
      const detail = (
        event as CustomEvent<{
          body?: BodyTypeKey;
          hair?: HairOptionKey;
          hairColor?: HairColorKey;
          lookTitle?: string;
        }>
      ).detail;
      if (!detail) return;
      setMode("presets");
      if (detail.body) setSelectedBody(detail.body);
      if (detail.hair) setSelectedHair(detail.hair);
      if (detail.hairColor) setSelectedHairColor(detail.hairColor);
      if (detail.lookTitle) {
        setProceedNotice(`Loaded ${detail.lookTitle} — ready to enter studio.`);
      }
    };
    window.addEventListener("kova:model-mode", handleSwitch);
    window.addEventListener("kova:load-look", handleLoadLook);
    return () => {
      window.removeEventListener("kova:model-mode", handleSwitch);
      window.removeEventListener("kova:load-look", handleLoadLook);
    };
  }, []);

  // Broadcast active mode changes back to TopNav compact bar
  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("kova:model-mode-changed", { detail: { mode } })
    );
  }, [mode]);

  useEffect(() => {
    return () => {
      if (uploadedPreviewUrl) {
        URL.revokeObjectURL(uploadedPreviewUrl);
      }
    };
  }, [uploadedPreviewUrl]);

  const activePreset =
    MODEL_PRESETS.find((p) => p.id === selectedBody) ?? MODEL_PRESETS[0];
  const activePresetIdx = MODEL_PRESETS.findIndex((p) => p.id === selectedBody);
  const activeHairLabel =
    HAIR_OPTIONS.find((h) => h.key === selectedHair)?.label ?? "SLICK";
  const activeColorObj =
    HAIR_COLOR_OPTIONS.find((c) => c.key === selectedHairColor) ??
    HAIR_COLOR_OPTIONS[0];

  const assetKey = getModelAssetKey(
    selectedBody,
    selectedHair,
    selectedHairColor
  );
  const mainImageSrc = getModelAssetPath(
    selectedBody,
    selectedHair,
    selectedHairColor
  );
  const hasRealAsset = AVAILABLE_MODEL_ASSETS.has(assetKey);

  const stepPreset = (delta: number) => {
    const nextIdx =
      (activePresetIdx + delta + MODEL_PRESETS.length) % MODEL_PRESETS.length;
    setSelectedBody(MODEL_PRESETS[nextIdx].id);
    setProceedNotice(null);
  };

  const handleFileSelection = (file: File | undefined) => {
    setUploadError(null);
    setProceedNotice(null);
    if (!file) return;

    if (!ALLOWED_MIME.has(file.type)) {
      setUploadError("Unsupported format. Please select a JPEG or PNG image.");
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      setUploadError("File exceeds 4 MB. Please choose a smaller photograph.");
      return;
    }

    if (uploadedPreviewUrl) {
      URL.revokeObjectURL(uploadedPreviewUrl);
    }

    const nextUrl = URL.createObjectURL(file);
    setUploadedPreviewUrl(nextUrl);
    setUploadedFileName(file.name);
    setUploadedFileSizeKb(Math.round(file.size / 1024));
    setMode("upload");
  };

  const handleRemovePhoto = () => {
    if (uploadedPreviewUrl) {
      URL.revokeObjectURL(uploadedPreviewUrl);
    }
    setUploadedPreviewUrl(null);
    setUploadedFileName(null);
    setUploadedFileSizeKb(null);
    setUploadError(null);
    setHasConsent(false);
    setProceedNotice(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileSelection(e.dataTransfer.files?.[0]);
  };

  const isUploadReady = Boolean(uploadedPreviewUrl && hasConsent);
  const canProceed = mode === "presets" || isUploadReady;

  const handleProceed = () => {
    if (!canProceed) return;
    const payload =
      mode === "presets"
        ? {
            mode: "presets",
            body: activePreset.id,
            hair: selectedHair,
            hairColor: selectedHairColor,
          }
        : {
            mode: "upload",
            fileName: uploadedFileName,
            fileSizeKb: uploadedFileSizeKb,
          };

    try {
      sessionStorage.setItem("kova:active-model", JSON.stringify(payload));
    } catch {
      // Ignore storage errors in restricted environments
    }

    setProceedNotice(
      mode === "presets"
        ? `Model locked: ${activePreset.label} · ${activeHairLabel} · ${activeColorObj.label}`
        : `Personal photograph locked for this session: ${uploadedFileName}`
    );
  };

  return (
    <section
      id="model-setup"
      aria-label="Reference Model Configuration"
      className="w-full bg-white px-5 pt-24 pb-20 md:px-7 md:pt-28 md:pb-28"
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png"
        onChange={(e) => handleFileSelection(e.target.files?.[0])}
        className="hidden"
      />

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:items-stretch lg:gap-16">
        {/* LEFT COLUMN: Editorial Title, 1px Hairline, Rich Description, Spec Ledger, 2-Row Selector & Stacked CTAs */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            {/* Micro Breadcrumb */}
            <p className="text-[10px] font-semibold tracking-[0.18em] text-[#525252] uppercase">
              REFERENCE MODEL &nbsp;/&nbsp;{" "}
              {mode === "presets"
                ? `${activeColorObj.label} · ${activeHairLabel} · ${activePreset.label}`
                : "PERSONAL UPLOAD"}
            </p>

            {/* Bold Architectural Uppercase Title + Right Spec (Fixed Min-Height to Prevent Jump) */}
            <div className="mt-3 flex min-h-[76px] items-baseline justify-between gap-4 md:min-h-[88px]">
              <h2
                id="model-setup-heading"
                tabIndex={-1}
                className="font-sans text-[32px] leading-[1.02] font-bold tracking-[-0.035em] text-[#0A0A0A] uppercase focus:outline-none md:text-[42px]"
              >
                {mode === "presets" ? (
                  <>
                    <span className="block whitespace-nowrap">
                      {activePreset.label} SILHOUETTE
                    </span>
                    <span className="block">MODEL {activePreset.index}</span>
                  </>
                ) : (
                  <>
                    <span className="block">CUSTOM FULL-BODY</span>
                    <span className="block">PHOTOGRAPH</span>
                  </>
                )}
              </h2>
              <span className="shrink-0 font-sans text-[14px] font-bold tracking-[0.04em] text-[#0A0A0A] uppercase">
                {mode === "presets"
                  ? activePreset.heightRef
                  : uploadedFileSizeKb
                  ? `${uploadedFileSizeKb} KB`
                  : "MAX 4 MB"}
              </span>
            </div>

            {/* Single Crisp 1px Horizontal Rule */}
            <div className="my-6 h-[1px] w-full bg-[#E5E5E5]" />

            {/* Pure-Text Editorial Copy — Heavier Weight, Zero Extra Lines */}
            <div className="min-h-[210px] space-y-4 font-sans text-[12px] leading-[1.85] font-medium tracking-[0.01em] text-[#262626] md:text-[13px]">
              <p>
                {mode === "presets"
                  ? activePreset.description
                  : "Upload a single full-body photograph directly from your device for AI garment try-on. Captured against a calm background with even light, your image allows KOVA to preview silhouette, proportion, and layering directly on your own frame."}
              </p>
              <p className="text-[#525252]">
                {mode === "presets"
                  ? `Calibrated at ${activePreset.heightRef} (${activePreset.proportionRef}) with ${activePreset.shoulderRef.toLowerCase()} proportions. Designed for both single-piece try-on and two-step outfit layering while keeping face, posture, and studio light consistent across every render.`
                  : "Your file stays in your browser for local format and size pre-check before any try-on begins. Uploaded photographs are processed strictly for your active fitting session and are never published to the public archive."}
              </p>
            </div>
          </div>

          <div className="mt-8">
            {/* RESTRAINED 2-ROW CARD SELECTOR (Row 1: Category Cards, Row 2: Pure Text Option Cards) */}
            {mode === "presets" ? (
              <div className="space-y-2.5">
                {/* Row 1: Category Cards */}
                <div
                  className="flex flex-wrap items-center gap-2"
                  role="tablist"
                  aria-label="Model attributes"
                >
                  {FILTER_TABS.map((tab) => {
                    const isActive = activeFilter === tab.key;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveFilter(tab.key)}
                        className={`min-w-[84px] border px-3 py-2 text-[10px] font-semibold tracking-[0.14em] uppercase transition-colors ${
                          isActive
                            ? "border-[#0A0A0A] bg-[#0A0A0A] text-white"
                            : "border-[#E5E5E5] bg-white text-[#0A0A0A] hover:border-[#0A0A0A]"
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {/* Row 2: Pure-Text Options for Active Dimension */}
                <div className="flex min-h-[38px] items-center">
                  {activeFilter === "hairColor" && (
                    <div className="flex flex-wrap items-center gap-2">
                      {HAIR_COLOR_OPTIONS.map((opt) => {
                        const isActive = selectedHairColor === opt.key;
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            onClick={() => {
                              setSelectedHairColor(opt.key);
                              setProceedNotice(null);
                            }}
                            className={`min-w-[84px] border px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] uppercase transition-colors ${
                              isActive
                                ? "border-[#0A0A0A] bg-[#0A0A0A] text-white"
                                : "border-[#E5E5E5] bg-white text-[#0A0A0A] hover:border-[#0A0A0A]"
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {activeFilter === "hairstyle" && (
                    <div className="flex flex-wrap items-center gap-2">
                      {HAIR_OPTIONS.map((opt) => {
                        const isActive = selectedHair === opt.key;
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            onClick={() => {
                              setSelectedHair(opt.key);
                              setProceedNotice(null);
                            }}
                            className={`min-w-[84px] border px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] uppercase transition-colors ${
                              isActive
                                ? "border-[#0A0A0A] bg-[#0A0A0A] text-white"
                                : "border-[#E5E5E5] bg-white text-[#0A0A0A] hover:border-[#0A0A0A]"
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {activeFilter === "body" && (
                    <div className="flex flex-wrap items-center gap-2">
                      {MODEL_PRESETS.map((preset) => {
                        const isActive = selectedBody === preset.id;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => {
                              setSelectedBody(preset.id);
                              setProceedNotice(null);
                            }}
                            className={`min-w-[84px] border px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] uppercase transition-colors ${
                              isActive
                                ? "border-[#0A0A0A] bg-[#0A0A0A] text-white"
                                : "border-[#E5E5E5] bg-white text-[#0A0A0A] hover:border-[#0A0A0A]"
                            }`}
                          >
                            {preset.label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                <ul className="space-y-2 text-[11px] leading-[1.6] font-light text-[#525252]">
                  <li>
                    01 — Single adult subject, head-to-toe full-body framing.
                  </li>
                  <li>
                    02 — Neutral standing pose with even, uncluttered lighting.
                  </li>
                  <li>03 — JPEG or PNG format, maximum 4 MB.</li>
                </ul>

                <label className="flex cursor-pointer items-start gap-2.5 border-t border-[#E5E5E5] pt-4">
                  <input
                    type="checkbox"
                    checked={hasConsent}
                    onChange={(e) => setHasConsent(e.target.checked)}
                    className="mt-0.5 h-3.5 w-3.5 accent-[#0A0A0A]"
                  />
                  <span className="text-[11px] leading-[1.55] font-light text-[#525252]">
                    I confirm this is an adult photograph I have the right to
                    use for virtual try-on in this session.
                  </span>
                </label>

                {uploadError && (
                  <p className="text-[11px] text-[#0A0A0A]">{uploadError}</p>
                )}
              </div>
            )}

            {/* Stacked Full-Width Monochrome Buttons */}
            <div className="mt-6 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={handleProceed}
                disabled={!canProceed}
                className={`h-11 w-full text-[10px] font-semibold tracking-[0.18em] uppercase transition-opacity ${
                  canProceed
                    ? "bg-[#0A0A0A] text-white hover:opacity-85"
                    : "cursor-not-allowed bg-[#E5E5E5] text-[#8A8A8A]"
                }`}
              >
                {mode === "presets"
                  ? "START FITTING WITH THIS MODEL"
                  : uploadedPreviewUrl
                  ? "START FITTING WITH MY PHOTO"
                  : "SELECT PHOTO FIRST"}
              </button>

              {mode === "presets" ? (
                <button
                  type="button"
                  onClick={() => {
                    setMode("upload");
                    setProceedNotice(null);
                  }}
                  className="h-11 w-full border border-[#0A0A0A] bg-white text-[10px] font-semibold tracking-[0.18em] text-[#0A0A0A] uppercase transition-colors hover:bg-[#0A0A0A] hover:text-white"
                >
                  UPLOAD YOUR FULL-BODY PHOTO
                </button>
              ) : (
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="h-11 border border-[#0A0A0A] bg-white text-[10px] tracking-[0.16em] text-[#0A0A0A] uppercase transition-colors hover:bg-[#0A0A0A] hover:text-white"
                  >
                    {uploadedPreviewUrl ? "REPLACE PHOTO" : "BROWSE FILE"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      handleRemovePhoto();
                      setMode("presets");
                    }}
                    className="h-11 border border-[#E5E5E5] bg-white text-[10px] tracking-[0.16em] text-[#525252] uppercase transition-colors hover:border-[#0A0A0A] hover:text-[#0A0A0A]"
                  >
                    USE STUDIO MODEL
                  </button>
                </div>
              )}
            </div>

            {proceedNotice && (
              <p className="mt-3 text-[11px] text-[#525252]">{proceedNotice}</p>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Single Large Full-Body Studio Portrait + Minimal Pager */}
        <div className="flex flex-col items-center lg:col-span-7">
          <div className="relative flex w-full items-center justify-center">
            {/* Subtle Horizontal Hairline Axis Behind Stage */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-1/2 hidden h-[1px] bg-[#E5E5E5] md:block"
            />

            {mode === "presets" ? (
              <div
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "ArrowLeft") {
                    e.preventDefault();
                    stepPreset(-1);
                  } else if (e.key === "ArrowRight") {
                    e.preventDefault();
                    stepPreset(1);
                  }
                }}
                aria-label="Studio model portrait stage — use left or right arrow keys to switch body silhouette"
                className="relative z-10 aspect-[3/4] w-full max-w-[500px] overflow-hidden bg-[#F2F2F2] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#0A0A0A]"
              >
                {hasRealAsset ? (
                  <img
                    key={assetKey}
                    src={mainImageSrc}
                    alt={`${activePreset.label} studio model — ${activeHairLabel} / ${activeColorObj.label}`}
                    className="h-full w-full object-cover object-top transition-opacity duration-200 ease-out"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between p-6">
                    <div className="flex items-center justify-between text-[9px] tracking-[0.18em] text-[#8A8A8A] uppercase">
                      <span>MODEL {activePreset.index}</span>
                      <span>3 : 4 FULL-BODY</span>
                    </div>

                    <div className="flex flex-col items-center justify-center text-center">
                      <p className="font-serif text-[24px] font-light text-[#0A0A0A]">
                        {activePreset.label} · {activeHairLabel}
                      </p>
                      <p className="mt-2 text-[10px] tracking-[0.18em] text-[#737373] uppercase">
                        {activeColorObj.label}
                      </p>
                      <p className="mt-5 text-[9px] tracking-[0.14em] text-[#A3A3A3]">
                        {mainImageSrc}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-[9px] tracking-[0.16em] text-[#8A8A8A] uppercase">
                      <span>{activePreset.heightRef}</span>
                      <span>{activePreset.proportionRef}</span>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              /* Upload Mode: Single 3:4 Drag & Drop / Instant Local Preview */
              <div className="relative z-10 w-full max-w-[500px]">
                {uploadedPreviewUrl ? (
                  <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#0A0A0A] bg-[#F2F2F2]">
                    <img
                      src={uploadedPreviewUrl}
                      alt="Uploaded full-body photograph preview"
                      className="h-full w-full object-cover object-top"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-white/90 px-4 py-2.5 text-[9px] tracking-[0.16em] text-[#0A0A0A] uppercase">
                      <span className="truncate">{uploadedFileName}</span>
                      <span className="shrink-0">{uploadedFileSizeKb} KB</span>
                    </div>
                  </div>
                ) : (
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => fileInputRef.current?.click()}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        fileInputRef.current?.click();
                      }
                    }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    className={`flex aspect-[3/4] w-full cursor-pointer flex-col items-center justify-center border border-dashed p-8 text-center transition-colors ${
                      isDragging
                        ? "border-[#0A0A0A] bg-[#ECECEC]"
                        : "border-[#CCCCCC] bg-[#F5F5F5] hover:border-[#0A0A0A]"
                    }`}
                  >
                    <span className="text-[10px] tracking-[0.2em] text-[#8A8A8A] uppercase">
                      3 : 4 FULL-BODY CANVAS
                    </span>
                    <p className="mt-3 font-serif text-[22px] font-light text-[#0A0A0A]">
                      Drop full-body photo here
                    </p>
                    <p className="mt-1.5 text-[10px] tracking-[0.16em] text-[#737373] uppercase">
                      OR CLICK TO BROWSE · JPEG / PNG ≤ 4 MB
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Minimal Reference-Style Pager Beneath Portrait (< • • • >) */}
          {mode === "presets" && (
            <div className="mt-4 flex items-center gap-3 text-[#0A0A0A]">
              <button
                type="button"
                onClick={() => stepPreset(-1)}
                aria-label="Previous model"
                className="px-1 text-[12px] text-[#737373] transition-colors hover:text-[#0A0A0A]"
              >
                ‹
              </button>
              <div className="flex items-center gap-1.5">
                {MODEL_PRESETS.map((preset) => {
                  const isActive = selectedBody === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setSelectedBody(preset.id)}
                      aria-label={`Select ${preset.label} model`}
                      className={`h-1.5 rounded-full transition-all ${
                        isActive ? "w-4 bg-[#0A0A0A]" : "w-1.5 bg-[#D4D4D4]"
                      }`}
                    />
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => stepPreset(1)}
                aria-label="Next model"
                className="px-1 text-[12px] text-[#737373] transition-colors hover:text-[#0A0A0A]"
              >
                ›
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
