"use client";

import React, { useState } from "react";
import { ACCESSORY_SLOTS } from "@/data/wireframeData";

const BODY_OPTIONS = ["SLIM", "ATHLETIC", "CURVY"] as const;
const HAIR_OPTIONS = ["SLICK", "WAVY"] as const;
const POSE_OPTIONS = ["FRONT", "3/4"] as const;

export function ModelStage() {
  const [body, setBody] = useState<(typeof BODY_OPTIONS)[number]>("SLIM");
  const [hair, setHair] = useState<(typeof HAIR_OPTIONS)[number]>("SLICK");
  const [pose, setPose] = useState<(typeof POSE_OPTIONS)[number]>("FRONT");

  return (
    <section
      aria-label="Virtual Fitting Model Stage"
      className="flex flex-col justify-between bg-white px-5 py-6 md:px-10 md:py-8 lg:min-h-[calc(100vh-205px)]"
    >
      {/* Top Stage Metadata */}
      <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-3">
        <div className="flex items-center gap-3">
          <span className="text-[10px] tracking-[0.18em] text-[#0A0A0A] uppercase">
            STAGE 01 — MODEL CANVAS
          </span>
          <span className="text-[10px] tracking-[0.16em] text-[#8A8A8A] uppercase">
            · {body} / {hair} / {pose}
          </span>
        </div>
        <div className="flex items-center gap-4 text-[10px] tracking-[0.18em] uppercase">
          <span className="text-[#8A8A8A]">COMPARE</span>
          <span className="border-b border-[#0A0A0A] pb-0.5 text-[#0A0A0A]">
            BEFORE / AFTER
          </span>
        </div>
      </div>

      {/* Center Hero Visual: 3:4 Studio Model + 4 Vertical Styling Accent Slots */}
      <div className="my-6 flex flex-1 flex-col items-center justify-center gap-6 md:my-8 xl:flex-row xl:items-stretch xl:justify-center xl:gap-8">
        {/* Main 3:4 Studio Model Wireframe */}
        <div className="relative flex aspect-[3/4] w-full max-w-[440px] flex-col justify-between border border-[#E5E5E5] bg-[#F7F7F7] p-4">
          {/* Top-left / Top-right quiet editorial markers */}
          <div className="flex items-start justify-between text-[10px] tracking-[0.16em] text-[#8A8A8A] uppercase">
            <span>BASE MODEL · 3:4</span>
            <span>PRESET 01/12</span>
          </div>

          {/* Center Wireframe Guide */}
          <div className="pointer-events-none flex flex-col items-center justify-center text-center">
            <p className="font-serif text-[22px] font-light tracking-[-0.01em] text-[#0A0A0A]">
              Studio Model Canvas
            </p>
            <p className="mt-1 font-serif text-[13px] italic text-[#737373]">
              Full-body pure #FFFFFF lighting · VTON Layer 01
            </p>
            <p className="mt-3 text-[10px] tracking-[0.2em] text-[#8A8A8A] uppercase">
              [ {body} · {hair} · {pose} ]
            </p>
          </div>

          {/* 1px Before / After Wipe Line Wireframe */}
          <div className="pointer-events-none absolute top-0 bottom-0 left-1/2 w-[1px] bg-[#0A0A0A]/25">
            <div className="absolute top-1/2 left-1/2 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#0A0A0A] bg-white text-[9px] tracking-tighter text-[#0A0A0A]">
              ↔
            </div>
          </div>

          {/* Bottom-left / Bottom-right compare tags */}
          <div className="flex items-end justify-between text-[10px] tracking-[0.18em] text-[#525252] uppercase">
            <span className="bg-white/90 px-2 py-0.5">BEFORE</span>
            <span className="bg-white/90 px-2 py-0.5">AFTER RENDER</span>
          </div>
        </div>

        {/* Adjacent Vertical 4-Slot Styling Accents Strip (Layer 2: Zero-API Accessories) */}
        <div className="grid w-full max-w-[440px] grid-cols-4 gap-3 xl:flex xl:w-[116px] xl:flex-col xl:justify-between xl:gap-3">
          {ACCESSORY_SLOTS.map((slot) => (
            <div
              key={slot.key}
              className="group flex flex-col justify-between border border-[#E5E5E5] bg-[#FAFAFA] p-2.5 transition-colors hover:border-[#0A0A0A] xl:flex-1"
            >
              <div className="flex items-center justify-between text-[9px] tracking-[0.16em] text-[#8A8A8A] uppercase">
                <span>{slot.code}</span>
                <span className="hidden xl:inline">1:1</span>
              </div>
              <div className="my-2 flex aspect-square items-center justify-center border border-dashed border-[#DFDFDF] bg-white xl:my-1.5 xl:aspect-auto xl:flex-1">
                <span className="text-[9px] tracking-[0.14em] text-[#A3A3A3] uppercase">
                  STILL
                </span>
              </div>
              <p className="truncate text-[9px] tracking-[0.16em] text-[#0A0A0A] uppercase">
                {slot.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Hairline Parameter Bar (SS26 Editorial Credit Rhythm) */}
      <div className="border-t border-[#E5E5E5] pt-4">
        <div className="flex flex-wrap items-center justify-between gap-y-3 text-[11px]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {/* Body */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] tracking-[0.18em] text-[#8A8A8A] uppercase">
                BODY
              </span>
              <div className="flex items-center gap-2">
                {BODY_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setBody(opt)}
                    className={`text-[10px] tracking-[0.14em] uppercase transition-colors ${
                      body === opt
                        ? "border-b border-[#0A0A0A] font-medium text-[#0A0A0A]"
                        : "text-[#737373] hover:text-[#0A0A0A]"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Hair */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] tracking-[0.18em] text-[#8A8A8A] uppercase">
                HAIR
              </span>
              <div className="flex items-center gap-2">
                {HAIR_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setHair(opt)}
                    className={`text-[10px] tracking-[0.14em] uppercase transition-colors ${
                      hair === opt
                        ? "border-b border-[#0A0A0A] font-medium text-[#0A0A0A]"
                        : "text-[#737373] hover:text-[#0A0A0A]"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Pose */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] tracking-[0.18em] text-[#8A8A8A] uppercase">
                POSE
              </span>
              <div className="flex items-center gap-2">
                {POSE_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setPose(opt)}
                    className={`text-[10px] tracking-[0.14em] uppercase transition-colors ${
                      pose === opt
                        ? "border-b border-[#0A0A0A] font-medium text-[#0A0A0A]"
                        : "text-[#737373] hover:text-[#0A0A0A]"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Secondary Flow: Custom Upload */}
          <button
            type="button"
            className="border border-[#E5E5E5] px-3 py-1.5 text-[10px] tracking-[0.18em] text-[#0A0A0A] uppercase transition-colors hover:border-[#0A0A0A]"
          >
            UPLOAD PHOTO ↗
          </button>
        </div>
      </div>
    </section>
  );
}
