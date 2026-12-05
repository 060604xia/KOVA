"use client";

import React from "react";
import { KovaWordmark } from "./KovaWordmark";
import type { ModelInputMode } from "@/data/modelPresets";

const NAV_COLUMNS = [
  ["STUDIO"],
  ["OUTERWEAR", "TOPS", "BOTTOMS"],
  ["HEADWEAR", "TIMEPIECE", "JEWELRY", "FOOTWEAR"],
  ["MODELS", "UPLOAD", "TUTORIAL", "ABOUT"],
];

const RIGHT_LINKS = ["VAULT (0)", "SEARCH"];

export function TopNav() {
  const scrollToModelSetup = (mode: ModelInputMode) => {
    window.dispatchEvent(
      new CustomEvent("kova:model-mode", { detail: { mode } })
    );
    const el = document.getElementById("model-setup");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleNavClick = (label: string) => {
    if (label === "MODELS" || label === "STUDIO") {
      scrollToModelSetup("presets");
    } else if (label === "UPLOAD") {
      scrollToModelSetup("upload");
    } else if (label === "TUTORIAL") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-5 pt-4 pb-4 text-white mix-blend-difference md:px-7 md:pt-5">
      <div className="grid grid-cols-2 items-start gap-y-4 md:grid-cols-6">
        {/* Column 1: Brand Wordmark */}
        <div className="flex items-start">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="pointer-events-auto inline-flex text-white transition-opacity hover:opacity-60"
            aria-label="KOVA"
          >
            <KovaWordmark className="h-[24px] w-auto md:h-[26px]" />
          </a>
        </div>

        {/* Columns 2–5: Minimal Stacked Menu Links */}
        {NAV_COLUMNS.map((items, colIndex) => (
          <nav
            key={colIndex}
            className="hidden flex-col items-start gap-[2px] md:flex"
          >
            {items.map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => handleNavClick(label)}
                className="pointer-events-auto text-left text-[10px] leading-[1.55] tracking-[0.08em] text-white uppercase transition-opacity hover:opacity-55"
              >
                {label}
              </button>
            ))}
          </nav>
        ))}

        {/* Column 6: Right-aligned Utility Links */}
        <div className="flex flex-col items-end gap-[2px]">
          {RIGHT_LINKS.map((label) => (
            <button
              key={label}
              type="button"
              className="pointer-events-auto text-right text-[10px] leading-[1.55] tracking-[0.08em] text-white uppercase transition-opacity hover:opacity-55"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
