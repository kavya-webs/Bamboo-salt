export type SaltForm = "powder" | "granules";
export type PackSize = "150g" | "300g";

export interface FormDetails {
  id: SaltForm;
  label: string;
  shortNote: string;
  texture: string;
  bestFor: string[];
}

export interface BambooSaltProduct {
  slug: string;
  id: string;
  roastLevel: 3 | 6 | 9 | 12;
  badge: string;
  name: string;
  subtitle: string;
  shortDescription: string;
  longDescription: string;
  image: string;
  accentColor: string;
  mineralTone: string;
  mineralHex: string;
  peakTemp: string;
  alkalinePh: string;
  firingDays: string;
  flavorProfile: string;
  prices: Record<PackSize, number>;
  forms: Record<SaltForm, FormDetails>;
  highlights: string[];
}

export const BAMBOO_SALT_PRODUCTS: BambooSaltProduct[] = [
  {
    slug: "3x-roasted-bamboo-salt",
    id: "bamu-3x",
    roastLevel: 3,
    badge: "3X Roasted",
    name: "3X Roasted Bamboo Salt",
    subtitle: "Everyday Mineral Balance • Triple Pinewood Fired",
    shortDescription:
      "Sun-dried sea salt packed in wild 3-year bamboo, sealed in red clay, and roasted three times over resinous pinewood for clean daily alkalinity.",
    longDescription:
      "Our 3X Roasted Bamboo Salt bridges culinary clarity and daily mineral wellness. Over three successive kiln firings reaching 800°C, natural bamboo sap and yellow clay minerals infuse into pure West Sea solar salt, stripping away harsh bitterness while leaving a soft, lightly sweet mineral finish.",
    image: "/images/product-3x.webp",
    accentColor: "#94c93b",
    mineralTone: "Warm Ivory-Alabaster",
    mineralHex: "#efe8cf",
    peakTemp: "800°C",
    alkalinePh: "9.6 pH",
    firingDays: "9 Days",
    flavorProfile: "Crisp, clean salinity with subtle sweet bamboo warmth",
    prices: {
      "150g": 24,
      "300g": 42,
    },
    forms: {
      powder: {
        id: "powder",
        label: "Powder",
        shortNote: "Silky micro-milled finish that dissolves on contact.",
        texture: "Ultra-fine velvety ivory powder",
        bestFor: [
          "Daily tooth & gum mineral brushing",
          "Smoothies, warm lemon water & green juices",
          "Baking, dressings & delicate culinary seasoning",
        ],
      },
      granules: {
        id: "granules",
        label: "Granules",
        shortNote: "Crisp hand-crushed crystals for finishing & slow hydration.",
        texture: "Crunchy natural mineral crystals",
        bestFor: [
          "Finishing grilled meats, vegetables & seafood",
          "Morning electrolyte mineral water infusions",
          "Simmering stocks, bone broths & ferments",
        ],
      },
    },
    highlights: [
      "3 full kiln cycles inside mature wild bamboo trunks",
      "Rich in bio-available magnesium, potassium, calcium & trace zinc",
      "Unbleached, zero anti-caking agents, zero microplastics",
    ],
  },
  {
    slug: "6x-roasted-bamboo-salt",
    id: "bamu-6x",
    roastLevel: 6,
    badge: "6X Roasted",
    name: "6X Roasted Bamboo Salt",
    subtitle: "Deep Cellular Vitality • Six-Fold Hearth Purification",
    shortDescription:
      "Roasted six times up to 1,000°C for amplified alkaline balance, rich smoky-umami character, and deeper pinewood resin infusion.",
    longDescription:
      "Crafted through six intensive firing cycles in fresh bamboo culms and Hwangto red clay, 6X Roasted Bamboo Salt develops a warm ash-ivory hue and unmistakable savory depth. Repeated pinewood firing concentrates trace electrolytes while softening sodium sharpness into a velvety, comforting mineral profile.",
    image: "/images/product-6x.webp",
    accentColor: "#b8dc54",
    mineralTone: "Smoked Amber-Ash",
    mineralHex: "#cbc2aa",
    peakTemp: "1,000°C",
    alkalinePh: "10.4 pH",
    firingDays: "18 Days",
    flavorProfile: "Savory umami depth with delicate roasted pine aroma",
    prices: {
      "150g": 38,
      "300g": 68,
    },
    forms: {
      powder: {
        id: "powder",
        label: "Powder",
        shortNote: "Effortless rapid dispersion for teas, tonics & cooking.",
        texture: "Fine smoke-tinted mineral dust",
        bestFor: [
          "Stirring into warm herbal infusions & broths",
          "Daily digestive & post-workout mineral tonics",
          "Chef-grade umami seasoning & rubs",
        ],
      },
      granules: {
        id: "granules",
        label: "Granules",
        shortNote: "Dense aromatic crystals built for slow-melt rituals.",
        texture: "Medium-coarse toasted mineral granules",
        bestFor: [
          "Slow-dissolving sublingual crystal ritual",
          "Plating artisanal sourdough, steaks & roasted roots",
          "Long-simmered soups and traditional kimchi brines",
        ],
      },
    },
    highlights: [
      "6 successive bamboo & red-clay kiln firings",
      "Higher alkaline pH (10.4) with pronounced savory umami",
      "Traditional pinewood resin combustion for natural mineral synergy",
    ],
  },
  {
    slug: "9x-roasted-bamboo-salt",
    id: "bamu-9x",
    roastLevel: 9,
    badge: "9X Master Purple",
    name: "9X Roasted Bamboo Salt",
    subtitle: "Rare Purple Fusion • Nine-Times Molten Alchemy",
    shortDescription:
      "Our pinnacle purple Jayeom bamboo salt—melted at 1,350°C on the ninth firing for peak alkalinity, redox vitality, and rare trace minerals.",
    longDescription:
      "9X Roasted Bamboo Salt represents the summit of centuries-old bamboo salt mastery. After eight rounds of fresh bamboo packing and pinewood roasting, the salt is fired a ninth time with pine resin until it melts like glowing amethyst lava above 1,350°C—forging purple crystalline columns renowned for extraordinary antioxidant potential and clean mineral resonance.",
    image: "/images/product-9x.webp",
    accentColor: "#cbe970",
    mineralTone: "Amethyst-Charcoal Fusion",
    mineralHex: "#8d7c8d",
    peakTemp: "1,350°C+",
    alkalinePh: "11.2 pH",
    firingDays: "30+ Days",
    flavorProfile: "Deep molten-mineral complexity with toasted egg-like umami",
    prices: {
      "150g": 64,
      "300g": 114,
    },
    forms: {
      powder: {
        id: "powder",
        label: "Powder",
        shortNote: "Stone-milled purple crystal powder for instant absorption.",
        texture: "Silky amethyst-grey micro-powder",
        bestFor: [
          "Morning warm-water alkaline elixir & matcha",
          "Targeted oral, throat & wellness rituals",
          "Micro-dosed finishing dust over fine dishes",
        ],
      },
      granules: {
        id: "granules",
        label: "Granules",
        shortNote: "Hand-cracked molten purple crystals in purest form.",
        texture: "Irregular amethyst-charcoal crystal shards",
        bestFor: [
          "Traditional slow-melt crystal wellness practice",
          "Ceremonial herbal teas & restorative broths",
          "Collector's reserve table & tasting salt",
        ],
      },
    },
    highlights: [
      "9 kiln cycles culminating in 1,350°C+ molten pine-resin fusion",
      "Peak 11.2 alkaline pH & strongest natural ORP mineral activity",
      "Hand-sorted purple crystal core, packed in UV-protective glass",
    ],
  },
  {
    slug: "12x-roasted-bamboo-salt",
    id: "bamu-12x",
    roastLevel: 12,
    badge: "12X Sovereign Reserve",
    name: "12X Roasted Bamboo Salt",
    subtitle: "Ultra-Rare 12-Cycle Alchemy • Sovereign Mineral Core",
    shortDescription:
      "Our rarest small-batch collector roast—re-packed and fired twelve times up to 1,500°C+ for maximum ORP potency and deep royal-violet crystal density.",
    longDescription:
      "12X Roasted Bamboo Salt extends the traditional nine-fold discipline across three additional cycles of fresh wild bamboo, Hwangto clay, and high-draft pine resin firing. Each extra fusion deepens the violet crystalline lattice, intensifies trace mineral bio-availability, and yields an exceptionally smooth, lingering alkaline finish reserved for dedicated practitioners.",
    image: "/images/product-12x.webp",
    accentColor: "#d7b56d",
    mineralTone: "Deep Royal Amethyst",
    mineralHex: "#6f5378",
    peakTemp: "1,500°C+",
    alkalinePh: "11.6 pH",
    firingDays: "40+ Days",
    flavorProfile: "Velvety, concentrated mineral depth with zero harshness",
    prices: {
      "150g": 88,
      "300g": 158,
    },
    forms: {
      powder: {
        id: "powder",
        label: "Powder",
        shortNote: "Micro-ground sovereign purple powder for daily tonics.",
        texture: "Velvety deep-violet mineral powder",
        bestFor: [
          "Concentrated morning alkaline hydration rituals",
          "Herbalist tonics, restoratives & warm teas",
          "Precision finishing dust for tasting menus",
        ],
      },
      granules: {
        id: "granules",
        label: "Granules",
        shortNote: "Dense hand-selected sovereign purple crystal shards.",
        texture: "Vitreous royal-purple molten crystals",
        bestFor: [
          "Slow-dissolving restorative crystal practice",
          "Long-steeped medicinal teas & broths",
          "Rare collector's cellar & apothecary reserve",
        ],
      },
    },
    highlights: [
      "12 full cycles of fresh bamboo packing & pinewood kiln fusion",
      "Ultra-alkaline 11.6 pH with maximum trace mineral saturation",
      "Strictly limited seasonal harvest packed in UV-shielded glass",
    ],
  },
];

export function getProductBySlug(slug: string): BambooSaltProduct | undefined {
  return BAMBOO_SALT_PRODUCTS.find((p) => p.slug === slug);
}

export const FORM_OPTIONS: { id: SaltForm; label: string }[] = [
  { id: "powder", label: "Powder" },
  { id: "granules", label: "Granules" },
];

export const SIZE_OPTIONS: PackSize[] = ["150g", "300g"];
