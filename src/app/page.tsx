import React from "react";
import { TopNav } from "@/components/TopNav";
import { HeroVideoStage } from "@/components/HeroVideoStage";
import { ModelSetupSection } from "@/components/ModelSetupSection";
import { CuratedLooksSection } from "@/components/CuratedLooksSection";
import { SiteFooter } from "@/components/SiteFooter";
import { HomeVaultHost } from "@/components/HomeVaultHost";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-[#0A0A0A]">
      {/* Fixed Floating Multi-Column Menu with Dynamic Difference Blend */}
      <TopNav />
      <HomeVaultHost />

      <main className="relative w-full">
        {/* Layer 1 (Sticky Base): Video drifts upward behind transparent top menu at 0.32x */}
        <HeroVideoStage />

        {/* Layer 2 (1.0x Sliding Curtain Sheet): Clean flat edge, no drop shadow */}
        <div className="relative z-10 w-full bg-white">
          {/* Screen 2: Reference Model Configuration & Local Photo Upload */}
          <ModelSetupSection />

          {/* Screen 3: Full-Bleed 50/50 Editorial Lookbook Checkerboard */}
          <CuratedLooksSection />

          {/* Quiet White Breathing Room Before Colophon */}
          <div className="h-16 w-full bg-white md:h-24" />

          {/* Quiet Editorial Book Colophon Footer (Hosts Fit & Privacy Modal) */}
          <SiteFooter />
        </div>
      </main>
    </div>
  );
}
