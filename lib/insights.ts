export type InsightCategory =
  | "Alchemy & Science"
  | "Rituals & Usage"
  | "Culinary";

export interface InsightArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: InsightCategory;
  publishedAt: string;
  readTime: string;
  author: string;
  image: string;
  keywords: string[];
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  relatedProductSlug: string;
}

export const INSIGHT_CATEGORIES: InsightCategory[] = [
  "Alchemy & Science",
  "Rituals & Usage",
  "Culinary",
];

export const BAMU_INSIGHTS: InsightArticle[] = [
  {
    slug: "what-is-9x-roasted-purple-bamboo-salt",
    title:
      "What Makes 9X Roasted Purple Bamboo Salt Different From Regular Sea Salt?",
    excerpt:
      "Why nine cycles inside wild bamboo, red Hwangto clay, and pinewood fire transform ordinary West Sea salt into amethyst alkaline crystals.",
    category: "Alchemy & Science",
    publishedAt: "2026-11-18",
    readTime: "5 min read",
    author: "Bamu Kiln Research Desk",
    image: "/images/product-9x.webp",
    keywords: [
      "9X purple bamboo salt",
      "Jayeom bamboo salt benefits",
      "alkaline mineral salt",
    ],
    relatedProductSlug: "9x-roasted-bamboo-salt",
    sections: [
      {
        heading: "Beyond Raw Evaporation: Fire as a Mineral Filter",
        paragraphs: [
          "Conventional table salt is stripped of trace ocean elements and bleached at industrial plants, while raw solar sea salts still hold volatile organic impurities and bitter magnesium chloride.",
          "Traditional nine-time roasted bamboo salt (Jayeom) takes aged West Sea solar salt through a multi-week thermal transformation inside fresh 3-year wild bamboo culms.",
        ],
      },
      {
        heading: "The Ninth Firing at 1,350°C+",
        paragraphs: [
          "During the first eight firings at 800°C to 1,000°C, ash-free bamboo silica and resinous red pinewood minerals bond with sodium crystals while volatile compounds burn away.",
          "On the ninth cycle, concentrated pinewood resin drives furnace temperatures past 1,350°C. The salt core liquefies like amber magma, then cools into solid violet-purple mineral stone prized for its clean finish and 11.2 alkaline pH.",
        ],
      },
      {
        heading: "Choosing Powder or Granules for Your Cabinet",
        paragraphs: [
          "Once cooled, Bamu grades each purple salt monolith into hand-cracked Granules for lozenge-style tasting or silky stone-milled Powder for effortless warm water hydration.",
        ],
      },
    ],
  },
  {
    slug: "powder-vs-granules-bamboo-salt-guide",
    title:
      "Bamboo Salt Powder vs. Granules: Choosing the Right Form for Daily Rituals",
    excerpt:
      "Both forms share the exact same roasted mineral chemistry—how particle geometry changes taste release, solubility, and kitchen pairing.",
    category: "Rituals & Usage",
    publishedAt: "2026-11-26",
    readTime: "4 min read",
    author: "Minji Park, Tea & Mineral Specialist",
    image: "/images/process-05-grade.webp",
    keywords: [
      "bamboo salt powder vs granules",
      "how to use bamboo salt",
      "morning mineral water",
    ],
    relatedProductSlug: "6x-roasted-bamboo-salt",
    sections: [
      {
        heading: "When to Reach for Ultra-Fine Powder",
        paragraphs: [
          "Stone-milled Powder disperses on contact without gritty sediment. It is the preferred form for warm morning hydration, ceremonial tea, post-workout electrolyte tonics, and gentle mineral oral rinses.",
          "Start with 1/4 teaspoon in 250 ml warm filtered water for 3X, or a pinch of 9X/12X Powder before breakfast.",
        ],
      },
      {
        heading: "Why Granules Shine in Slow Rituals & Finishing",
        paragraphs: [
          "Granules are cracked from fused kiln pillars and sifted for crunch and slow mineral release. Placed beneath the tongue or dissolved gradually in herbal infusions, they release smoky bamboo warmth without an abrupt saline spike.",
          "In the kitchen, Granules elevate seared steaks, roasted root vegetables, dark chocolate, and broth bowls right before serving.",
        ],
      },
    ],
  },
  {
    slug: "science-behind-1500c-pinewood-kiln-roasting",
    title:
      "Inside the 1,500°C Pinewood Kiln: How Fire & Hwangto Clay Transform Marine Minerals",
    excerpt:
      "A closer look at the thermodynamic journey connecting three-year wild bamboo sap, mountain red clay, and resin-rich red pine fuel.",
    category: "Alchemy & Science",
    publishedAt: "2026-12-02",
    readTime: "6 min read",
    author: "Master Kiln Guild at Bamu",
    image: "/images/craft-kiln.webp",
    keywords: [
      "bamboo salt kiln process",
      "Hwangto red clay bamboo salt",
      "1500C molten bamboo salt",
    ],
    relatedProductSlug: "12x-roasted-bamboo-salt",
    sections: [
      {
        heading: "Three Ingredients, Zero Shortcuts",
        paragraphs: [
          "True bamboo salt requires four living natural inputs: 3-year cured West Sea salt, mature mountain bamboo culms, Hwangto yellow-red clay caps, and aged red pine firewood.",
          "Gas burners or electrical furnaces cannot replicate the volatile pine aromatics and natural carbon reduction created inside an earthen pinewood chamber.",
        ],
      },
      {
        heading: "Thermal Decomposition of Impurities",
        paragraphs: [
          "Most modern microplastics degrade completely between 350°C and 650°C. By firing every tier from 800°C (3X) up to 1,500°C+ (12X), volatile synthetic contaminants are eliminated while beneficial potassium, magnesium, calcium, and bamboo-derived trace minerals concentrate inside the molten crystal lattice.",
        ],
      },
    ],
  },
  {
    slug: "alkaline-ph-trace-minerals-and-orp-explained",
    title:
      "Alkaline pH (9.6–11.6) & Trace Mineral Bioavailability in Bamboo Salt",
    excerpt:
      "Understanding why multi-cycle roasting shifts neutral solar sea salt into high-pH alkaline minerals across 3X, 6X, 9X, and 12X tiers.",
    category: "Alchemy & Science",
    publishedAt: "2026-12-05",
    readTime: "5 min read",
    author: "Bamu Quality Assurance Lab",
    image: "/images/product-12x.webp",
    keywords: [
      "bamboo salt alkaline pH",
      "12X bamboo salt 11.6 pH",
      "trace mineral electrolyte salt",
    ],
    relatedProductSlug: "12x-roasted-bamboo-salt",
    sections: [
      {
        heading: "Why Roasting Moves the pH Scale",
        paragraphs: [
          "Raw sea salt dissolved in distilled water hovers right around pH 7.0. As bamboo ash minerals—particularly potassium carbonate and silicate compounds—infuse into molten sodium chloride over 3, 6, 9, and 12 firings, the resulting solution shifts progressively alkaline: 9.6 pH at 3X, 10.4 pH at 6X, 11.2 pH at 9X, and 11.6 pH in our Sovereign 12X.",
        ],
      },
      {
        heading: "Smoother Palate, Higher Balance",
        paragraphs: [
          "High alkalinity doesn't just show up on lab strips—you taste it immediately. Instead of a sharp chemical sting at the back of your throat, roasted bamboo salt tastes remarkably round, lingering with gentle savory depth.",
        ],
      },
    ],
  },
  {
    slug: "culinary-umami-pairing-3x-and-6x-bamboo-salt",
    title:
      "Chef's Guide: Seasoning Broths, Vegetables & Tea with 3X & 6X Bamboo Salt",
    excerpt:
      "How Michelin kitchens and fermenters use triple- and six-times roasted bamboo salt to add subtle roasted depth without masking delicate ingredients.",
    category: "Culinary",
    publishedAt: "2026-12-08",
    readTime: "4 min read",
    author: "Chef Hyunwoo Kim",
    image: "/images/product-3x.webp",
    keywords: [
      "cooking with bamboo salt",
      "3X bamboo salt recipes",
      "6X umami finishing salt",
    ],
    relatedProductSlug: "3x-roasted-bamboo-salt",
    sections: [
      {
        heading: "3X Powder for Everyday Clean Seasoning",
        paragraphs: [
          "Fired three times to 800°C, 3X retains bright ocean crispness kissed by light bamboo sweetness. Swap it 1:1 wherever refined salt sits on your prep station—from fermented dressings and rice bowls to baked fruit.",
        ],
      },
      {
        heading: "6X Granules for Hearth-Fired Savory Depth",
        paragraphs: [
          "When roasted six times to 1,000°C, gentle sulfur and pinewood notes create an unmistakable dashi-like umami lift. Pinch 6X Granules over charred cabbage, poached fish, mushroom consommé, or soft-boiled eggs.",
        ],
      },
    ],
  },
  {
    slug: "sourcing-wild-3-year-bamboo-and-microplastic-free-salt",
    title:
      "Why Wild 3-Year Bamboo & Sun-Dried West Sea Salt Leave Zero Microplastics Behind",
    excerpt:
      "From seasonal autumn culm harvesting to lab-screened kiln purification—inside Bamu's soil-to-crystal sourcing standards.",
    category: "Rituals & Usage",
    publishedAt: "2026-12-10",
    readTime: "4 min read",
    author: "Bamu Sourcing Team",
    image: "/images/forest-backdrop.webp",
    keywords: [
      "microplastic free bamboo salt",
      "sustainable bamboo harvest",
      "Korean West Sea salt",
    ],
    relatedProductSlug: "3x-roasted-bamboo-salt",
    sections: [
      {
        heading: "Regenerative Grove Stewardship",
        paragraphs: [
          "Because bamboo is a fast-regenerating grass rather than slow hardwood timber, selectively thinning three-year culms every autumn strengthens root rhizomes and preserves dense mountain canopy.",
        ],
      },
      {
        heading: "Verified From Grove to Apothecary Jar",
        paragraphs: [
          "Combined with wind-cured West Sea solar salt drained of bitter bittern for 36 months, every single-origin Bamu jar captures clean forest ecology and fire purity in one heirloom seasoning.",
        ],
      },
    ],
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return BAMU_INSIGHTS.find((item) => item.slug === slug);
}
