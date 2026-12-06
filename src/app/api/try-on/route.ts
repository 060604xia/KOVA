import { NextResponse } from "next/server";
import {
  AVAILABLE_TRYON_ASSETS,
  getTryOnAssetPath,
  getTryOnKey,
} from "@/data/tryOnRegistry";
import { getProductById } from "@/data/tryOnRegistry";

interface TryOnRequestBody {
  modelKey?: string;
  productId?: string;
  pairedProductId?: string | null;
}

export async function POST(request: Request) {
  let body: TryOnRequestBody;
  try {
    body = (await request.json()) as TryOnRequestBody;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const modelKey = body.modelKey?.trim() || "slim-slick-black";
  const productId = body.productId?.trim();
  if (!productId) {
    return NextResponse.json(
      { error: "Missing productId." },
      { status: 400 }
    );
  }

  const product = getProductById(productId);
  if (!product) {
    return NextResponse.json(
      { error: "Garment not found in catalog." },
      { status: 404 }
    );
  }

  // 1. Zero-cost cache hit: serve pre-verified static render immediately
  const tryOnKey = getTryOnKey(modelKey, productId);
  if (AVAILABLE_TRYON_ASSETS.has(tryOnKey)) {
    return NextResponse.json({
      status: "completed",
      source: "cached",
      imageUrl: getTryOnAssetPath(modelKey, productId),
      modelKey,
      productId,
    });
  }

  // 2. Demo v1 preview response (live Clothsy API intentionally disabled in Demo)
  const apiKey = process.env.CLOTHSY_API_KEY;
  if (!apiKey) {
    return NextResponse.json({
      status: "preview-ready",
      source: "demo-preview",
      imageUrl: product.imageSrc ?? null,
      modelKey,
      productId,
      note: "Demo preview mode active — live AI try-on is not enabled in Demo v1.",
    });
  }

  // Live Clothsy integration point (ready for Day-1 API key validation)
  return NextResponse.json(
    {
      status: "queued",
      source: "clothsy",
      modelKey,
      productId,
      note: "Clothsy live try-on endpoint ready.",
    },
    { status: 202 }
  );
}
