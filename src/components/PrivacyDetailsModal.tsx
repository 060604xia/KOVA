"use client";

import React, { useEffect } from "react";

interface PrivacyDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DISCLOSURES = [
  {
    index: "01",
    title: "AI STYLING PREVIEW & SIZING",
    body: "Virtual try-on renders generated on KOVA are AI visual previews built to evaluate silhouette, layering proportion, and styling direction. Actual garment drape, fabric weight, and sizing may vary—always verify measurements against original garment specifications before purchase.",
  },
  {
    index: "02",
    title: "PRESET STUDIO MODELS (ZERO UPLOAD)",
    body: "Default fitting flows use KOVA's calibrated parametric studio models (body silhouette, hairstyle, and hair color). No personal imagery is collected, uploaded, or stored when styling with studio presets.",
  },
  {
    index: "03",
    title: "PERSONAL PHOTOGRAPH PRE-CHECK & SESSION PRIVACY",
    body: "Optional full-body photographs stay inside your browser for local format (JPEG/PNG) and size (<= 4 MB) pre-check prior to any try-on request. When submitted for virtual try-on, images are processed solely for your active session through the server-side try-on endpoint (upstream render links expire after 24 hours; raw upload references are never published to the public archive) and can be cleared anytime via USE STUDIO MODEL.",
  },
];

export function PrivacyDetailsModal({
  isOpen,
  onClose,
}: PrivacyDetailsModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-5"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[620px] border border-[#E5E5E5] bg-white text-[#0A0A0A]"
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-[#E5E5E5] px-6 py-5 md:px-8">
          <div>
            <p className="text-[10px] tracking-[0.2em] text-[#8A8A8A] uppercase">
              KOVA DISCLOSURE
            </p>
            <h3
              id="privacy-modal-title"
              className="mt-1 font-serif text-[24px] leading-none font-light text-[#0A0A0A]"
            >
              Fit &amp; Privacy Details
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-[10px] tracking-[0.18em] text-[#0A0A0A] uppercase transition-opacity hover:opacity-55 focus:outline-none focus-visible:underline"
          >
            CLOSE ×
          </button>
        </div>

        {/* Body */}
        <div className="divide-y divide-[#E5E5E5] px-6 md:px-8">
          {DISCLOSURES.map((item) => (
            <div key={item.index} className="py-5">
              <div className="flex items-baseline gap-3">
                <span className="text-[10px] tracking-[0.16em] text-[#8A8A8A]">
                  {item.index}
                </span>
                <h4 className="text-[11px] font-semibold tracking-[0.14em] text-[#0A0A0A] uppercase">
                  {item.title}
                </h4>
              </div>
              <p className="mt-2.5 text-[12px] leading-[1.75] font-normal text-[#525252]">
                {item.body}
              </p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-[#E5E5E5] px-6 py-4 md:px-8">
          <span className="text-[10px] tracking-[0.16em] text-[#8A8A8A] uppercase">
            AI STYLING PREVIEW · FIT MAY VARY
          </span>
          <button
            type="button"
            onClick={onClose}
            className="border border-[#0A0A0A] bg-[#0A0A0A] px-4 py-2 text-[10px] tracking-[0.18em] text-white uppercase transition-opacity hover:opacity-80"
          >
            UNDERSTOOD
          </button>
        </div>
      </div>
    </div>
  );
}
