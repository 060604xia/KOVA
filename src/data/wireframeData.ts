export type CategoryKey = "outerwear" | "tops" | "bottoms" | "accessories";

export interface WireframeItem {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  category: CategoryKey;
  slot?: "headwear" | "timepiece" | "jewelry" | "footwear";
  aspect: "4:5" | "1:1";
}

export interface VaultEntry {
  id: string;
  index: string;
  title: string;
  modelSpec: string;
  pieces: string;
  savedAt: string;
}

export const CATEGORIES: { key: CategoryKey; label: string; editorialTitle: string; count: number }[] = [
  { key: "outerwear", label: "OUTERWEAR", editorialTitle: "Outerwear", count: 4 },
  { key: "tops", label: "TOPS", editorialTitle: "Tops", count: 4 },
  { key: "bottoms", label: "BOTTOMS", editorialTitle: "Bottoms", count: 4 },
  { key: "accessories", label: "ACCESSORIES", editorialTitle: "Styling Accents", count: 4 },
];

export const WIREFRAME_CATALOG: Record<CategoryKey, WireframeItem[]> = {
  outerwear: [
    {
      id: "out-01",
      code: "ARC-01",
      name: "Double-Breasted Wool Coat",
      subtitle: "Relaxed Shoulder · Slate Wool",
      category: "outerwear",
      aspect: "4:5",
    },
    {
      id: "out-02",
      code: "ARC-02",
      name: "Structured Leather Blouson",
      subtitle: "Workwear Pocket · Calfskin",
      category: "outerwear",
      aspect: "4:5",
    },
    {
      id: "out-03",
      code: "ARC-03",
      name: "Belted Gabardine Trench",
      subtitle: "Water-Repellent Cotton",
      category: "outerwear",
      aspect: "4:5",
    },
    {
      id: "out-04",
      code: "ARC-04",
      name: "Collarless Atelier Jacket",
      subtitle: "Raw-Edge Virgin Wool",
      category: "outerwear",
      aspect: "4:5",
    },
  ],
  tops: [
    {
      id: "top-01",
      code: "TOP-01",
      name: "Crisp Poplin Box Shirt",
      subtitle: "Concealed Placket · Optic White",
      category: "tops",
      aspect: "4:5",
    },
    {
      id: "top-02",
      code: "TOP-02",
      name: "Fine Merino Mockneck",
      subtitle: "Second-Skin Rib · Ink Black",
      category: "tops",
      aspect: "4:5",
    },
    {
      id: "top-03",
      code: "TOP-03",
      name: "Draped Silk Tunic",
      subtitle: "Bias Cut · Matte Satin",
      category: "tops",
      aspect: "4:5",
    },
    {
      id: "top-04",
      code: "TOP-04",
      name: "Heavyweight Jersey Tank",
      subtitle: "Compact Cotton · Chalk",
      category: "tops",
      aspect: "4:5",
    },
  ],
  bottoms: [
    {
      id: "bot-01",
      code: "BOT-01",
      name: "Double-Pleated Wide Trouser",
      subtitle: "High Rise · Dry Wool",
      category: "bottoms",
      aspect: "4:5",
    },
    {
      id: "bot-02",
      code: "BOT-02",
      name: "Column Maxi Skirt",
      subtitle: "Center Vent · Compact Twill",
      category: "bottoms",
      aspect: "4:5",
    },
    {
      id: "bot-03",
      code: "BOT-03",
      name: "Curved-Leg Selvedge Denim",
      subtitle: "Unwashed Indigo · Rigid",
      category: "bottoms",
      aspect: "4:5",
    },
    {
      id: "bot-04",
      code: "BOT-04",
      name: "Tailored Bermuda Short",
      subtitle: "Knee Length · Crisp Gabardine",
      category: "bottoms",
      aspect: "4:5",
    },
  ],
  accessories: [
    {
      id: "acc-01",
      code: "ACC-01",
      name: "Sculpted Felt Cloche",
      subtitle: "Headwear · Studio Still",
      category: "accessories",
      slot: "headwear",
      aspect: "1:1",
    },
    {
      id: "acc-02",
      code: "ACC-02",
      name: "Tank Rectangular Watch",
      subtitle: "Timepiece · Brushed Steel",
      category: "accessories",
      slot: "timepiece",
      aspect: "1:1",
    },
    {
      id: "acc-03",
      code: "ACC-03",
      name: "Sterling Signet & Cuff",
      subtitle: "Jewelry · 925 Silver",
      category: "accessories",
      slot: "jewelry",
      aspect: "1:1",
    },
    {
      id: "acc-04",
      code: "ACC-04",
      name: "Square-Toe Leather Derby",
      subtitle: "Footwear · Stacked Heel",
      category: "accessories",
      slot: "footwear",
      aspect: "1:1",
    },
  ],
};

export const ACCESSORY_SLOTS = [
  { key: "headwear", label: "HEADWEAR", code: "01", activePlaceholder: "Sculpted Felt Cloche" },
  { key: "timepiece", label: "TIMEPIECE", code: "02", activePlaceholder: "Tank Rectangular Watch" },
  { key: "jewelry", label: "JEWELRY", code: "03", activePlaceholder: "Unassigned" },
  { key: "footwear", label: "FOOTWEAR", code: "04", activePlaceholder: "Square-Toe Derby" },
] as const;

export const VAULT_ENTRIES: VaultEntry[] = [
  {
    id: "look-01",
    index: "01",
    title: "winter monochrome study with wool coat & wide trouser",
    modelSpec: "SLIM / SLICK / FRONT",
    pieces: "ARC-01 + BOT-01 + 3 ACCENTS",
    savedAt: "DEC 01",
  },
  {
    id: "look-02",
    index: "02",
    title: "workwear leather blouson over crisp poplin",
    modelSpec: "ATHLETIC / WAVY / 3/4",
    pieces: "ARC-02 + TOP-01 + 2 ACCENTS",
    savedAt: "DEC 01",
  },
  {
    id: "look-03",
    index: "03",
    title: "evening draped silk tunic & column maxi silhouette",
    modelSpec: "CURVY / SLICK / FRONT",
    pieces: "TOP-03 + BOT-02 + 4 ACCENTS",
    savedAt: "DEC 01",
  },
];
