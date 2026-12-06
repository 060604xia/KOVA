"use client";

import React, { useEffect, useState } from "react";
import { PrivacyDetailsModal } from "./PrivacyDetailsModal";

export function SiteFooter() {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  useEffect(() => {
    const onOpenPrivacy = () => setPrivacyOpen(true);
    window.addEventListener("kova:open-privacy", onOpenPrivacy);
    return () => window.removeEventListener("kova:open-privacy", onOpenPrivacy);
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer
        aria-label="Site colophon"
        className="w-full border-t border-[#E5E5E5] bg-white px-5 py-6 text-[#525252] md:px-7 md:py-7"
      >
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-3 text-[10px] tracking-[0.14em] uppercase sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="font-semibold text-[#0A0A0A]">KOVA © 2026</span>
            <span className="text-[#8A8A8A]">
              AI STYLING PREVIEW · FIT &amp; SIZING MAY VARY
            </span>
          </div>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="text-[#525252] uppercase transition-colors hover:text-[#0A0A0A] focus:outline-none focus-visible:underline"
            >
              FIT &amp; PRIVACY
            </button>
            <button
              type="button"
              onClick={handleBackToTop}
              className="text-[#0A0A0A] uppercase transition-opacity hover:opacity-55 focus:outline-none focus-visible:underline"
            >
              BACK TO TOP ↑
            </button>
          </div>
        </div>
      </footer>

      <PrivacyDetailsModal
        isOpen={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />
    </>
  );
}
