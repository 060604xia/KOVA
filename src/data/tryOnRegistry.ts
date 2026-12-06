import {
  SHOP_PRODUCTS,
  type ShopProduct,
} from "./shopCatalog";

/**
 * Drop flat-lay / ghost-mannequin product shots into:
 *   public/images/catalog/<productId>.jpg  (e.g. arc-02.jpg)
 * and add the productId below to render them with zero 404s.
 */
export const AVAILABLE_CATALOG_STILLS = new Set<string>([]);

/**
 * Drop verified AI try-on results into:
 *   public/images/tryon/<modelKey>__<productId>.jpg
 *   (e.g. slim-slick-black__arc-02.jpg)
 * and add the key below so clicks serve cached renders at 0 API cost.
 */
export const AVAILABLE_TRYON_ASSETS = new Set<string>([]);

export function getTryOnKey(modelKey: string, productId: string): string {
  return `${modelKey}__${productId}`;
}

export function getTryOnAssetPath(modelKey: string, productId: string): string {
  return `/images/tryon/${getTryOnKey(modelKey, productId)}.jpg`;
}

export function getCatalogStillPath(productId: string): string {
  return `/images/catalog/${productId}.jpg`;
}

export function getProductById(id: string): ShopProduct | undefined {
  return SHOP_PRODUCTS.find((item) => item.id === id);
}

/**
 * Suggest complementary 2-step pairing garments (Proposal #10):
 * outerwear/tops suggest bottoms; bottoms suggest outerwear/tops.
 */
export function getRecommendedPairings(product: ShopProduct): ShopProduct[] {
  const targetCategories =
    product.category === "bottoms"
      ? ["tops", "outerwear"]
      : product.category === "accessories"
      ? ["outerwear", "tops"]
      : ["bottoms"];

  const sameLook = SHOP_PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      targetCategories.includes(p.category) &&
      p.lookIds?.some((lid) => product.lookIds?.includes(lid))
  );

  const others = SHOP_PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      targetCategories.includes(p.category) &&
      !sameLook.some((s) => s.id === p.id)
  );

  return [...sameLook, ...others].slice(0, 3);
}

export function getStylingAccents(): ShopProduct[] {
  return SHOP_PRODUCTS.filter((p) => p.category === "accessories");
}

const VAULT_STORAGE_KEY = "kova:vault-looks";

export function saveLookRecipeToVault(params: {
  modelKey: string;
  modelLabel: string;
  size: string;
  product: ShopProduct;
  pairedItem: ShopProduct | null;
  accents: ShopProduct[];
}): boolean {
  try {
    const raw = window.localStorage.getItem(VAULT_STORAGE_KEY);
    const existing = raw ? (JSON.parse(raw) as Array<{ id: string }>) : [];
    const recipeParts = [
      params.product.code,
      ...(params.pairedItem ? [params.pairedItem.code] : []),
      ...params.accents.map((a) => a.code),
    ];
    const lookId = `${params.modelKey}-${recipeParts.join("-")}`;

    if (!existing.some((e) => e.id === lookId)) {
      const nextEntry = {
        id: lookId,
        index: String(existing.length + 1).padStart(2, "0"),
        title: params.pairedItem
          ? `${params.product.name} + ${params.pairedItem.name}`
          : params.product.name,
        modelSpec: `${params.modelLabel} · SIZE ${params.size}`,
        pieces: recipeParts.join(" · "),
        savedAt: "SAVED TODAY",
      };
      const updated = [nextEntry, ...existing];
      window.localStorage.setItem(VAULT_STORAGE_KEY, JSON.stringify(updated));
      window.dispatchEvent(
        new CustomEvent("kova:vault-count", {
          detail: { count: updated.length },
        })
      );
    }
    return true;
  } catch {
    return false;
  }
}
