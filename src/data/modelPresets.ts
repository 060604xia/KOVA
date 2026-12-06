export type BodyTypeKey = "slim" | "athletic" | "curvy";
export type HairOptionKey = "slick" | "wavy" | "short";
export type HairColorKey = "black" | "espresso" | "blonde";
export type ModelInputMode = "presets" | "upload";
export type FilterDimensionKey = "hairColor" | "hairstyle" | "body";

export interface ModelPreset {
  id: BodyTypeKey;
  index: string;
  label: string;
  description: string;
  heightRef: string;
  proportionRef: string;
  shoulderRef: string;
  fitNote: string;
}

export const MODEL_PRESETS: ModelPreset[] = [
  {
    id: "slim",
    index: "01",
    label: "SLIM",
    description:
      "Elongated column frame with narrow shoulders and clean vertical drape. Captured under locked diffuse studio lighting at a neutral 50mm focal length to preserve natural coat length, sleeve break, and trouser proportion without perspective distortion. Ideal for evaluating oversized outerwear, structured shirting, and fluid tailoring before committing to a full look.",
    heightRef: "176 CM",
    proportionRef: "XS / EU 34",
    shoulderRef: "38 CM · NARROW COLUMN",
    fitNote: "RELAXED DRAPE · CLEAN VERTICAL LINE",
  },
  {
    id: "athletic",
    index: "02",
    label: "ATHLETIC",
    description:
      "Balanced structured shoulder line with a straight torso and defined posture. Shot under locked diffuse studio lighting at a neutral 50mm focal length so structured blazers, leather blousons, and wide-leg trousers settle with realistic shoulder tension and clean hem geometry. Built for testing architectural layering and sharp outerwear silhouettes.",
    heightRef: "178 CM",
    proportionRef: "M / EU 38",
    shoulderRef: "42 CM · STRUCTURED STRAIGHT",
    fitNote: "SHARP SHOULDER · BALANCED VOLUME",
  },
  {
    id: "curvy",
    index: "03",
    label: "CURVY",
    description:
      "Defined waistline with fuller hip proportion and authentic fabric movement across the silhouette. Photographed under locked diffuse studio lighting at a neutral 50mm focal length to accurately preview waist cinching, skirt column drape, and high-rise trouser balance. Calibrated for natural proportion clarity across both single-piece and two-step outfit builds.",
    heightRef: "172 CM",
    proportionRef: "L / EU 42",
    shoulderRef: "40 CM · DEFINED WAIST",
    fitNote: "NATURAL TENSION · SCULPTED DRAPE",
  },
];

export const HAIR_COLOR_OPTIONS: {
  key: HairColorKey;
  label: string;
}[] = [
  { key: "black", label: "JET BLACK" },
  { key: "espresso", label: "ESPRESSO" },
  { key: "blonde", label: "ASH BLONDE" },
];

export const HAIR_OPTIONS: { key: HairOptionKey; label: string }[] = [
  { key: "slick", label: "SLICK" },
  { key: "wavy", label: "WAVY" },
  { key: "short", label: "SHORT" },
];

/**
 * Deterministic asset path for Muse-generated studio model portraits.
 * Drop files into public/images/models/<body-hair-color>.jpg when ready
 * and add the key to AVAILABLE_MODEL_ASSETS below.
 */
export const AVAILABLE_MODEL_ASSETS = new Set<string>([
  "slim-slick-black",
]);

export const DEFAULT_STUDIO_PREVIEW_PATH = "/images/models/slim-slick-black.jpg";

export function getModelAssetKey(
  body: BodyTypeKey,
  hair: HairOptionKey,
  hairColor: HairColorKey
): string {
  return `${body}-${hair}-${hairColor}`;
}

export function getModelAssetPath(
  body: BodyTypeKey,
  hair: HairOptionKey,
  hairColor: HairColorKey
): string {
  return `/images/models/${getModelAssetKey(body, hair, hairColor)}.jpg`;
}
