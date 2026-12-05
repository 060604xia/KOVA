import React from "react";

export function EditorialFilmStrip() {
  return (
    <section
      aria-label="Editorial Film Strip"
      className="w-full border-b border-[#E5E5E5] bg-white"
    >
      <div className="mx-auto grid max-w-[1680px] grid-cols-1 items-center gap-4 px-5 py-5 md:grid-cols-12 md:px-10 md:py-6">
        {/* Left Editorial Statement */}
        <div className="md:col-span-4">
          <p className="text-[10px] tracking-[0.2em] text-[#8A8A8A] uppercase">
            TIER 01 — EDITORIAL FILM STRIP
          </p>
          <h1 className="mt-1.5 font-serif text-[26px] leading-[1.08] font-light tracking-[-0.02em] text-[#0A0A0A] md:text-[32px]">
            Silhouette Study,{" "}
            <span className="italic">in pure light.</span>
          </h1>
        </div>

        {/* Right Seamless #FFFFFF Looping Video Wireframe Slot */}
        <div className="md:col-span-8">
          <div className="relative flex h-[88px] w-full items-center justify-between overflow-hidden border border-[#E5E5E5] bg-[#FAFAFA] px-5 md:h-[100px]">
            {/* 4 subtle film frames */}
            <div className="pointer-events-none absolute inset-0 grid grid-cols-4 divide-x divide-[#EFEFEF]">
              <div className="flex items-end p-2.5">
                <span className="text-[9px] tracking-[0.16em] text-[#B0B0B0] uppercase">
                  FRAME 01
                </span>
              </div>
              <div className="flex items-end p-2.5">
                <span className="text-[9px] tracking-[0.16em] text-[#B0B0B0] uppercase">
                  FRAME 02
                </span>
              </div>
              <div className="flex items-end p-2.5">
                <span className="text-[9px] tracking-[0.16em] text-[#B0B0B0] uppercase">
                  FRAME 03
                </span>
              </div>
              <div className="flex items-end p-2.5">
                <span className="text-[9px] tracking-[0.16em] text-[#B0B0B0] uppercase">
                  FRAME 04
                </span>
              </div>
            </div>

            {/* 1px Vertical Scan Wipe Motif */}
            <div className="pointer-events-none absolute top-0 bottom-0 left-[46%] w-[1px] bg-[#0A0A0A]">
              <span className="absolute top-2 left-2 whitespace-nowrap bg-white px-1.5 py-0.5 text-[9px] tracking-[0.16em] text-[#0A0A0A] uppercase">
                1PX SCAN WIPE
              </span>
            </div>

            {/* Center Label */}
            <div className="relative z-10 ml-auto flex items-center gap-3 bg-[#FAFAFA]/90 px-2 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0A0A0A]" />
              <span className="text-[10px] tracking-[0.18em] text-[#525252] uppercase">
                SILENT LOOPING HEADER VIDEO · #FFFFFF EDGE LOCK
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
