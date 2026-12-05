import type {
  BodyTypeKey,
  HairColorKey,
  HairOptionKey,
} from "./modelPresets";

export interface CuratedLook {
  id: string;
  index: string;
  seasonTag: string;
  title: string;
  subtitle: string;
  model: {
    body: BodyTypeKey;
    hair: HairOptionKey;
    hairColor: HairColorKey;
    label: string;
  };
  recipe: {
    top: string;
    bottom: string;
    accents: string;
  };
  assetKey: string;
  assetPath: string;
}

/**
 * Register verified pre-rendered lookbook images here once dropped into
 * public/images/looks/<assetKey>.jpg to render real photography with zero 404s.
 */
export const AVAILABLE_LOOK_ASSETS = new Set<string>([]);

export const CURATED_LOOKS: CuratedLook[] = [
  {
    id: "look-01",
    index: "01",
    seasonTag: "ARCHITECTURAL DAYWEAR · 2-STEP CHAIN",
    title: "Poplin Box Shirt & Wide Wool Trouser",
    subtitle:
      "Crisp concealed-placket shirting balanced against high-rise dry wool volume for clean vertical drape.",
    model: {
      body: "slim",
      hair: "slick",
      hairColor: "black",
      label: "SLIM · SLICK · JET BLACK",
    },
    recipe: {
      top: "TOP-01 · Crisp Poplin Box Shirt",
      bottom: "BOT-01 · Double-Pleated Wide Trouser",
      accents: "ACC-03 Sculpted Cuff · ACC-04 Flat Loafer",
    },
    assetKey: "look-01-tailoring",
    assetPath: "/images/looks/look-01-tailoring.jpg",
  },
  {
    id: "look-02",
    index: "02",
    seasonTag: "FLUID SILHOUETTE · 2-STEP CHAIN",
    title: "Draped Silk Tunic & Column Maxi Skirt",
    subtitle:
      "Bias-cut matte satin layered over a compact twill column skirt to preview elongated motion and proportion.",
    model: {
      body: "athletic",
      hair: "wavy",
      hairColor: "espresso",
      label: "ATHLETIC · WAVY · ESPRESSO",
    },
    recipe: {
      top: "TOP-03 · Draped Silk Tunic",
      bottom: "BOT-02 · Column Maxi Skirt",
      accents: "ACC-02 Tank Timepiece · ACC-04 Leather Heel",
    },
    assetKey: "look-02-column",
    assetPath: "/images/looks/look-02-column.jpg",
  },
];
