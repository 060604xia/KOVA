import React from "react";
import { TopNav } from "@/components/TopNav";
import { HeroVideoStage } from "@/components/HeroVideoStage";
import { ModelSetupSection } from "@/components/ModelSetupSection";
import { StatementParallax } from "@/components/StatementParallax";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-[#0A0A0A]">
      {/* Fixed Floating Multi-Column Menu with Dynamic Difference Blend */}
      <TopNav />

      <main className="relative w-full">
        {/* Layer 1 (Sticky Base): Video drifts upward behind transparent top menu at 0.32x */}
        <HeroVideoStage />

        {/* Layer 2 (1.0x Sliding Curtain Sheet): Clean flat edge, no drop shadow */}
        <div className="relative z-10 w-full bg-white">
          {/* Reference Model Configuration & Local Photo Upload */}
          <ModelSetupSection />

          {/* Quiet White Breathing Room Before Closing Statement */}
          <div className="h-16 w-full bg-white md:h-24" />

          {/* Closing Section: Parallax Window AI Styling & Privacy Statement */}
          <StatementParallax />

          {/* Bottom White Breathing Space */}
          <div className="h-32 w-full bg-white md:h-40" />
        </div>
      </main>
    </div>
  );
}
