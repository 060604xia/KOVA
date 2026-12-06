"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  SHOP_CATEGORIES,
  SHOP_PRODUCTS,
  type AccessorySlotKey,
  type ShopCategoryKey,
} from "@/data/shopCatalog";

function isShopCategory(val: string | null): val is ShopCategoryKey {
  return (
    val === "all" ||
    val === "outerwear" ||
    val === "tops" ||
    val === "bottoms" ||
    val === "accessories"
  );
}

function isAccessorySlot(val: string | null): val is AccessorySlotKey {
  return (
    val === "headwear" ||
    val === "timepiece" ||
    val === "jewelry" ||
    val === "footwear"
  );
}

export function ShopCatalogView() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const rawCategory = searchParams.get("category");
  const rawSlot = searchParams.get("slot");
  const activeLook = searchParams.get("look");

  const activeCategory: ShopCategoryKey = isShopCategory(rawCategory)
    ? rawCategory
    : "all";
  const activeSlot: AccessorySlotKey | null = isAccessorySlot(rawSlot)
    ? rawSlot
    : null;

  const filteredProducts = useMemo(() => {
    return SHOP_PRODUCTS.filter((item) => {
      if (activeLook && item.lookIds?.includes(activeLook)) {
        return true;
      }
      if (activeLook) {
        return false;
      }
      if (activeCategory !== "all" && item.category !== activeCategory) {
        return false;
      }
      if (activeSlot && item.slot !== activeSlot) {
        return false;
      }
      return true;
    });
  }, [activeCategory, activeLook, activeSlot]);

  const handleSelectCategory = (key: ShopCategoryKey) => {
    if (key === "all") {
      router.push("/shop", { scroll: false });
    } else {
      router.push(`/shop?category=${key}`, { scroll: false });
    }
  };

  return (
    <main className="min-h-screen w-full bg-white px-5 pt-24 pb-24 md:px-7 md:pt-28 md:pb-32">
      <div className="mx-auto max-w-[1440px]">
        {/* Pure-Text Category Filter Bar (Zero Borders, Zero Pills) */}
        <div className="flex flex-col justify-between gap-4 pb-10 md:flex-row md:items-baseline md:pb-12">
          <nav
            aria-label="Shop categories"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {SHOP_CATEGORIES.map((cat) => {
              const isActive = !activeLook && activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => handleSelectCategory(cat.key)}
                  className={`text-[10px] tracking-[0.16em] uppercase transition-colors focus:outline-none ${
                    isActive
                      ? "font-semibold text-[#0A0A0A]"
                      : "text-[#8A8A8A] hover:text-[#0A0A0A]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}

            {activeLook && (
              <button
                type="button"
                onClick={() => handleSelectCategory("all")}
                className="text-[10px] font-semibold tracking-[0.16em] text-[#0A0A0A] uppercase transition-opacity hover:opacity-55"
              >
                {activeLook.toUpperCase()} · VIEW ALL ×
              </button>
            )}

            {!activeLook && activeSlot && (
              <button
                type="button"
                onClick={() => handleSelectCategory("accessories")}
                className="text-[10px] font-semibold tracking-[0.16em] text-[#0A0A0A] uppercase transition-opacity hover:opacity-55"
              >
                {activeSlot.toUpperCase()} ×
              </button>
            )}
          </nav>

          <span className="text-[10px] tracking-[0.16em] text-[#8A8A8A] uppercase">
            {String(filteredProducts.length).padStart(2, "0")} PIECES
          </span>
        </div>

        {/* Our Legacy Borderless 4-Column Catalog Grid */}
        <div
          data-shop-grid="true"
          className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-16"
        >
          {filteredProducts.map((item) => (
            <article key={item.id} data-product-card={item.id}>
              <Link
                href={`/shop/${item.id}`}
                className="group block w-full text-left focus:outline-none focus-visible:opacity-75"
              >
                {/* Frameless 3:4 Product Visual */}
                <div className="aspect-[3/4] w-full overflow-hidden bg-[#F5F5F5]">
                  {item.imageSrc ? (
                    <img
                      src={item.imageSrc}
                      alt={item.name}
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between p-4 md:p-5">
                      <span className="text-[10px] tracking-[0.14em] text-[#A3A3A3] uppercase">
                        {item.code}
                      </span>
                      <span className="text-center font-serif text-[16px] font-light text-[#525252]">
                        {item.material}
                      </span>
                      <span className="text-[10px] tracking-[0.14em] text-[#A3A3A3] uppercase">
                        {item.slot ?? item.category}
                      </span>
                    </div>
                  )}
                </div>

                {/* Strictly 2 Lines of Pure Text Beneath Image */}
                <div className="mt-3 space-y-1">
                  <h2 className="truncate font-sans text-[12px] font-medium text-[#0A0A0A]">
                    {item.name}
                  </h2>
                  <p className="truncate font-sans text-[11px] text-[#737373]">
                    {item.material} &nbsp;·&nbsp; {item.price}
                  </p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
