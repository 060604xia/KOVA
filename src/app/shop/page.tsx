import React, { Suspense } from "react";
import type { Metadata } from "next";
import { TopNav } from "@/components/TopNav";
import { HomeVaultHost } from "@/components/HomeVaultHost";
import { ShopCatalogView } from "@/components/ShopCatalogView";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Shop — KOVA",
  description:
    "Curated minimalist outerwear, shirting, trousers, and studio styling accents.",
};

export default function ShopPage() {
  return (
    <div className="min-h-screen bg-white text-[#0A0A0A]">
      <TopNav />
      <HomeVaultHost />

      <Suspense
        fallback={
          <main className="min-h-screen w-full bg-white px-5 pt-28 md:px-7" />
        }
      >
        <ShopCatalogView />
      </Suspense>

      <SiteFooter />
    </div>
  );
}
