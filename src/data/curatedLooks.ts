import type {
  BodyTypeKey,
  HairColorKey,
  HairOptionKey,
} from "./modelPresets";

export interface CuratedLook {
  id: string;
  index: string;
  imageSide: "left" | "right";
  category: "outerwear" | "tops" | "accessories";
  seasonTag: string;
  title: string;
  editorialCopy: string;
  ctaLabel: string;
  model: {
    body: BodyTypeKey;
    hair: HairOptionKey;
    hairColor: HairColorKey;
    label: string;
  };
  mediaType: "image" | "video-still";
  assetKey: string;
  assetPath: string;
}

/**
 * Register available editorial lookbook images under public/images/editorial/
 * to avoid 404 requests. Replace images anytime with Muse/ComfyUI renders.
 */
export const AVAILABLE_LOOK_ASSETS = new Set<string>([
  "look-01-outerwear",
  "look-02-layering",
  "look-03-trench",
]);

export const CURATED_LOOKS: CuratedLook[] = [
  {
    id: "look-01",
    index: "01",
    imageSide: "left",
    category: "outerwear",
    seasonTag: "LOOK 01 · RAW DENIM & OUTERWEAR",
    title: "Structured Indigo Workwear & Leather",
    editorialCopy:
      "Heavyweight raw Japanese indigo cut with an architectural shoulder line and contrast topstitching, worn over curved-leg selvedge denim and finished with matte black leather gloves.",
    ctaLabel: "SHOP & TRY OUTERWEAR →",
    model: {
      body: "slim",
      hair: "slick",
      hairColor: "black",
      label: "SLIM · SLICK · JET BLACK",
    },
    mediaType: "image",
    assetKey: "look-01-outerwear",
    assetPath: "/images/editorial/look-01-outerwear.jpg",
  },
  {
    id: "look-02",
    index: "02",
    imageSide: "right",
    category: "tops",
    seasonTag: "LOOK 02 · ESSENTIAL LAYERING",
    title: "Crisp Poplin Box Shirt & Wide Wool",
    editorialCopy:
      "Concealed-placket optic white cotton poplin balanced against high-rise double-pleated dry-wool trousers and flat black leather loafers for calm, elongated vertical drape.",
    ctaLabel: "SHOP & TRY GARMENTS →",
    model: {
      body: "athletic",
      hair: "wavy",
      hairColor: "espresso",
      label: "ATHLETIC · WAVY · ESPRESSO",
    },
    mediaType: "image",
    assetKey: "look-02-layering",
    assetPath: "/images/editorial/look-02-layering.jpg",
  },
  {
    id: "look-03",
    index: "03",
    imageSide: "left",
    category: "outerwear",
    seasonTag: "LOOK 03 · TAILORED TRENCH & MERINO",
    title: "Belted Gabardine Trench & Fine Merino",
    editorialCopy:
      "Water-repellent cotton gabardine cinched cleanly at the waist over second-skin merino rib—calibrated for crisp collar tension, sculptural proportion, and effortless movement.",
    ctaLabel: "SHOP & TRY THIS LOOK →",
    model: {
      body: "curvy",
      hair: "short",
      hairColor: "black",
      label: "CURVY · SHORT · JET BLACK",
    },
    mediaType: "video-still",
    assetKey: "look-03-trench",
    assetPath: "/videos/tutorial.mp4#t=3.4",
  },
];
