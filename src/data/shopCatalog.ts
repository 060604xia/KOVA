export type ShopCategoryKey =
  | "all"
  | "outerwear"
  | "tops"
  | "bottoms"
  | "accessories";

export type AccessorySlotKey =
  | "headwear"
  | "timepiece"
  | "jewelry"
  | "footwear";

export interface ShopProduct {
  id: string;
  code: string;
  name: string;
  material: string;
  price: string;
  category: Exclude<ShopCategoryKey, "all">;
  slot?: AccessorySlotKey;
  lookIds?: string[];
  vtonLayer: "Layer 01 · AI Try-On" | "Layer 02 · Studio Accent";
  editorialNote: string;
  fitNote: string;
  sizes: string[];
  imageSrc?: string;
}

export const SHOP_CATEGORIES: { key: ShopCategoryKey; label: string }[] = [
  { key: "all", label: "ALL" },
  { key: "outerwear", label: "OUTERWEAR" },
  { key: "tops", label: "TOPS" },
  { key: "bottoms", label: "BOTTOMS" },
  { key: "accessories", label: "ACCESSORIES" },
];

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: "arc-02",
    code: "ARC-02",
    name: "Structured Indigo Work Jacket",
    material: "Raw Japanese Denim",
    price: "$640",
    category: "outerwear",
    lookIds: ["look-01"],
    vtonLayer: "Layer 01 · AI Try-On",
    editorialNote:
      "Cut from 14oz unwashed Japanese selvedge indigo with contrast ecru topstitching, squared patch pockets, and a clean boxy shoulder line designed to layer cleanly over fine knitwear.",
    fitNote: "Relaxed architectural fit. True to size; size down for a closer shoulder.",
    sizes: ["XS", "S", "M", "L"],
    imageSrc: "/images/editorial/look-01-outerwear.jpg",
  },
  {
    id: "arc-01",
    code: "ARC-01",
    name: "Double-Breasted Wool Coat",
    material: "Slate Virgin Wool",
    price: "$1,180",
    category: "outerwear",
    vtonLayer: "Layer 01 · AI Try-On",
    editorialNote:
      "Full-length double-breasted overcoat in brushed slate virgin wool with gently dropped shoulders, horn buttons, and an elongated back vent for effortless vertical drape.",
    fitNote: "Generous tailored silhouette intended to layer over structured blazers.",
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "arc-03",
    code: "ARC-03",
    name: "Belted Gabardine Trench",
    material: "Water-Repellent Cotton",
    price: "$960",
    category: "outerwear",
    lookIds: ["look-03"],
    vtonLayer: "Layer 01 · AI Try-On",
    editorialNote:
      "Tightly woven dry-hand cotton gabardine finished with a wide storm flap, raglan sleeves, and a self-fabric waist belt that cinches cleanly without bulk.",
    fitNote: "Fluid knee-below proportion. Take your standard size.",
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "arc-04",
    code: "ARC-04",
    name: "Collarless Atelier Jacket",
    material: "Raw-Edge Virgin Wool",
    price: "$790",
    category: "outerwear",
    vtonLayer: "Layer 01 · AI Try-On",
    editorialNote:
      "Minimalist single-breasted jacket with a clean jewel neckline, concealed front closure, and unlined hand-finished seams for weightless indoor-to-outdoor layering.",
    fitNote: "Straight column cut with crisp shoulder structure.",
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "top-01",
    code: "TOP-01",
    name: "Crisp Poplin Box Shirt",
    material: "Optic White Cotton",
    price: "$320",
    category: "tops",
    lookIds: ["look-02"],
    vtonLayer: "Layer 01 · AI Try-On",
    editorialNote:
      "High-density Italian cotton poplin shirt with a concealed button placket, structured point collar, and subtle back yoke pleat that holds clean volume tucked or worn loose.",
    fitNote: "Relaxed oversized proportion. Take your regular size for editorial volume.",
    sizes: ["XS", "S", "M", "L"],
    imageSrc: "/images/editorial/look-02-layering.jpg",
  },
  {
    id: "top-02",
    code: "TOP-02",
    name: "Fine Merino Mockneck",
    material: "Ink Black Rib Knit",
    price: "$290",
    category: "tops",
    lookIds: ["look-03"],
    vtonLayer: "Layer 01 · AI Try-On",
    editorialNote:
      "Extra-fine 18-gauge merino wool knitted in a whisper-thin second-skin rib with extended cuffs and a clean standing mock collar built for base layering.",
    fitNote: "Close body-skimming fit with natural knit stretch.",
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "top-03",
    code: "TOP-03",
    name: "Draped Silk Tunic",
    material: "Matte Heavy Satin",
    price: "$540",
    category: "tops",
    vtonLayer: "Layer 01 · AI Try-On",
    editorialNote:
      "Bias-cut matte silk tunic with a fluid boat neckline and elongated side splits that skim cleanly over high-rise trousers and column skirts.",
    fitNote: "Fluid relaxed drape. True to size.",
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "top-04",
    code: "TOP-04",
    name: "Heavyweight Jersey Tank",
    material: "Compact Chalk Cotton",
    price: "$160",
    category: "tops",
    vtonLayer: "Layer 01 · AI Try-On",
    editorialNote:
      "Dense 280gsm organic cotton jersey cut with a straight high neckline and cleanly bound armholes to anchor structured outerwear.",
    fitNote: "Clean slim column fit.",
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "bot-01",
    code: "BOT-01",
    name: "Double-Pleated Wide Trouser",
    material: "Charcoal Dry Wool",
    price: "$540",
    category: "bottoms",
    lookIds: ["look-02"],
    vtonLayer: "Layer 01 · AI Try-On",
    editorialNote:
      "High-rise tailored trousers cut from cool-touch dry wool with deep double front pleats, pressed center creases, and a full-length wide leg that breaks cleanly over flat loafers.",
    fitNote: "High waist, full wide leg. Take your standard EU waist size.",
    sizes: ["XS", "S", "M", "L"],
    imageSrc: "/images/editorial/look-02-layering.jpg",
  },
  {
    id: "bot-03",
    code: "BOT-03",
    name: "Curved-Leg Selvedge Denim",
    material: "Unwashed Indigo",
    price: "$420",
    category: "bottoms",
    lookIds: ["look-01"],
    vtonLayer: "Layer 01 · AI Try-On",
    editorialNote:
      "Rigid raw indigo denim engineered with subtle outseam curvature to create a sculptural bowed silhouette without excess waist volume.",
    fitNote: "Mid-to-high rise; softens gently with wear.",
    sizes: ["XS", "S", "M", "L"],
    imageSrc: "/images/editorial/look-01-outerwear.jpg",
  },
  {
    id: "bot-02",
    code: "BOT-02",
    name: "Column Maxi Skirt",
    material: "Compact Black Twill",
    price: "$460",
    category: "bottoms",
    vtonLayer: "Layer 01 · AI Try-On",
    editorialNote:
      "Straight ankle-grazing column skirt in structured matte twill featuring a clean concealed side zip and deep rear walking vent.",
    fitNote: "Tailored straight hip and elongated hem.",
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "bot-04",
    code: "BOT-04",
    name: "Tailored Bermuda Short",
    material: "Dry Gabardine",
    price: "$360",
    category: "bottoms",
    vtonLayer: "Layer 01 · AI Try-On",
    editorialNote:
      "Below-knee tailored shorts in crisp wool-cotton gabardine with clean slash pockets and wide cuffs.",
    fitNote: "Relaxed mid-thigh to knee volume.",
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "acc-01",
    code: "ACC-01",
    name: "Structured Cashmere Beanie",
    material: "Brushed Rib Cashmere",
    price: "$190",
    category: "accessories",
    slot: "headwear",
    lookIds: ["look-01"],
    vtonLayer: "Layer 02 · Studio Accent",
    editorialNote:
      "Mid-weight Scottish cashmere knitted in a crisp shallow fisherman rib with a clean double turn-up cuff.",
    fitNote: "One size. Attached directly in Layer 02 outfit recipes at zero API cost.",
    sizes: ["ONE SIZE"],
  },
  {
    id: "acc-02",
    code: "ACC-02",
    name: "Brushed Steel Tank Watch",
    material: "316L Steel · Calfskin",
    price: "$480",
    category: "accessories",
    slot: "timepiece",
    lookIds: ["look-03"],
    vtonLayer: "Layer 02 · Studio Accent",
    editorialNote:
      "Minimal rectangular brushed-steel case with an unbranded matte chalk dial and flat black calfskin strap.",
    fitNote: "24mm case width. Zero-API styling accent slot.",
    sizes: ["ONE SIZE"],
  },
  {
    id: "acc-03",
    code: "ACC-03",
    name: "Sculpted Sterling Cuff",
    material: "925 Brushed Silver",
    price: "$340",
    category: "accessories",
    slot: "jewelry",
    vtonLayer: "Layer 02 · Studio Accent",
    editorialNote:
      "Hand-cast open silver cuff with softly chamfered edges and a quiet satin matte finish designed to slip cleanly over knit cuffs.",
    fitNote: "Slightly adjustable open fit.",
    sizes: ["ONE SIZE"],
  },
  {
    id: "acc-04",
    code: "ACC-04",
    name: "Minimal Flat Leather Loafer",
    material: "Matte Black Calfskin",
    price: "$590",
    category: "accessories",
    slot: "footwear",
    lookIds: ["look-01", "look-02", "look-03"],
    vtonLayer: "Layer 02 · Studio Accent",
    editorialNote:
      "Low-profile almond-toe penny loafer crafted in smooth matte calfskin on a slim leather outsole to ground wide trousers and column skirts.",
    fitNote: "True to EU sizing.",
    sizes: ["37", "38", "39", "40", "41"],
  },
];
