import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TopNav } from "@/components/TopNav";
import { HomeVaultHost } from "@/components/HomeVaultHost";
import { ProductTryOnView } from "@/components/ProductTryOnView";
import { SHOP_PRODUCTS } from "@/data/shopCatalog";
import { getProductById } from "@/data/tryOnRegistry";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return SHOP_PRODUCTS.map((product) => ({ id: product.id }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) {
    return { title: "Not Found — KOVA" };
  }
  return {
    title: `${product.name} — KOVA Virtual Try-On`,
    description: product.editorialNote,
  };
}

export default async function ProductTryOnPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white text-[#0A0A0A]">
      <TopNav />
      <HomeVaultHost />
      <ProductTryOnView product={product} />
    </div>
  );
}
