"use client";

import React, { useEffect, useState } from "react";
import type { VaultEntry } from "@/data/wireframeData";

interface VaultDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  entries?: VaultEntry[];
  onStartFitting?: () => void;
}

/**
 * Unreality Check-inspired 1px horizontal ruled editorial index drawer.
 */
export function VaultDrawer({
  isOpen,
  onClose,
  entries = [],
  onStartFitting,
}: VaultDrawerProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeEntry =
    entries.find((entry) => entry.id === hoveredId) ?? entries[0] ?? null;
  const countLabel = String(entries.length).padStart(2, "0");

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/20"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Personal Wardrobe Vault"
    >
      <div
        className="flex h-full w-full max-w-[560px] flex-col border-l border-[#E5E5E5] bg-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#E5E5E5] px-6 py-5 md:px-8">
          <div>
            <p className="text-[10px] tracking-[0.2em] text-[#8A8A8A] uppercase">
              TIER 04 — LOCAL LOOKBOOK ARCHIVE
            </p>
            <h2 className="mt-1 font-serif text-[26px] leading-none font-light text-[#0A0A0A]">
              Wardrobe Vault
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-[10px] tracking-[0.18em] text-[#0A0A0A] uppercase transition-opacity hover:opacity-55 focus:outline-none focus-visible:underline"
          >
            CLOSE ×
          </button>
        </div>

        {activeEntry ? (
          <>
            {/* Active Preview Strip */}
            <div className="grid grid-cols-12 gap-5 border-b border-[#E5E5E5] bg-[#FAFAFA] px-6 py-5 md:px-8">
              <div className="col-span-4 flex aspect-[3/4] flex-col justify-between border border-[#E5E5E5] bg-[#F3F3F3] p-2.5">
                <span className="text-[10px] tracking-[0.14em] text-[#8A8A8A] uppercase">
                  LOOK {activeEntry.index}
                </span>
                <span className="text-center text-[10px] tracking-[0.14em] text-[#A3A3A3] uppercase">
                  3:4 RENDER
                </span>
                <span className="text-[10px] tracking-[0.12em] text-[#8A8A8A] uppercase">
                  {activeEntry.savedAt}
                </span>
              </div>
              <div className="col-span-8 flex flex-col justify-between py-1">
                <div>
                  <p className="text-[10px] tracking-[0.18em] text-[#8A8A8A] uppercase">
                    SELECTED LOOK RECIPE
                  </p>
                  <p className="mt-2 font-serif text-[19px] leading-snug font-light text-[#0A0A0A]">
                    {activeEntry.title}
                  </p>
                </div>
                <div className="space-y-1 border-t border-[#E5E5E5] pt-3 text-[10px] tracking-[0.16em] text-[#525252] uppercase">
                  <p>MODEL: {activeEntry.modelSpec}</p>
                  <p>PIECES: {activeEntry.pieces}</p>
                </div>
              </div>
            </div>

            {/* 1px Horizontal Ruled Index Rows */}
            <div data-lenis-prevent className="flex-1 overflow-y-auto">
              <div className="divide-y divide-[#E5E5E5] border-b border-[#E5E5E5]">
                {entries.map((entry) => {
                  const isSelected = entry.id === activeEntry.id;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onMouseEnter={() => setHoveredId(entry.id)}
                      onClick={() => setHoveredId(entry.id)}
                      className={`flex w-full items-baseline justify-between gap-4 px-6 py-4 text-left transition-colors md:px-8 ${
                        isSelected
                          ? "bg-[#F7F7F7]"
                          : "bg-white hover:bg-[#FAFAFA]"
                      }`}
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="text-[10px] tracking-[0.16em] text-[#8A8A8A]">
                          {entry.index}
                        </span>
                        <span className="font-serif text-[16px] leading-snug text-[#0A0A0A]">
                          {entry.title}
                        </span>
                      </div>
                      <span className="shrink-0 text-[10px] tracking-[0.16em] text-[#8A8A8A] uppercase">
                        {entry.savedAt}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        ) : (
          /* Honest Empty State aligned with VAULT (0) */
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <p className="text-[10px] tracking-[0.2em] text-[#8A8A8A] uppercase">
              ARCHIVE EMPTY
            </p>
            <h3 className="mt-3 font-serif text-[22px] font-light text-[#0A0A0A]">
              No saved looks yet
            </h3>
            <p className="mt-3 max-w-[340px] text-[12px] leading-[1.75] text-[#525252]">
              Configure a studio reference model and compose an outfit to save
              re-openable Look Recipes locally in your browser.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartFitting?.();
              }}
              className="mt-7 border border-[#0A0A0A] bg-[#0A0A0A] px-6 py-3 text-[10px] font-semibold tracking-[0.18em] text-white uppercase transition-opacity hover:opacity-80"
            >
              CONFIGURE MODEL
            </button>
          </div>
        )}

        {/* Drawer Footer */}
        <div className="flex items-center justify-between border-t border-[#E5E5E5] px-6 py-4 text-[10px] tracking-[0.16em] text-[#8A8A8A] uppercase md:px-8">
          <span>STORED LOCALLY · ZERO DB COST</span>
          <span>{countLabel} / 24 SLOTS</span>
        </div>
      </div>
    </div>
  );
}
