export type FaqCategory =
  | "Roasting & Tiers"
  | "Powder & Granules"
  | "Minerals & Purity"
  | "Orders & Wholesale";

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
  featuredOnHome?: boolean;
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  "Roasting & Tiers",
  "Powder & Granules",
  "Minerals & Purity",
  "Orders & Wholesale",
];

export const BAMU_FAQS: FaqItem[] = [
  {
    id: "roast-tiers",
    category: "Roasting & Tiers",
    featuredOnHome: true,
    question:
      "What is the difference between 3X, 6X, 9X, and 12X Roasted Bamboo Salt?",
    answer:
      "Each number reflects how many times sun-dried West Sea solar salt is packed into fresh 3-year bamboo trunks, sealed in Hwangto clay, and roasted over pinewood. 3X (800°C) offers bright daily salinity; 6X (1,000°C) adds rich smoky umami; 9X (1,350°C+) melts into purple Bamboo Salt Stone; and 12X (1,500°C+) extends that molten fusion for maximum trace mineral density and 11.6 alkaline pH.",
  },
  {
    id: "forms-comparison",
    category: "Powder & Granules",
    featuredOnHome: true,
    question: "Should I pick Powder form or Granules form?",
    answer:
      "Both forms deliver the exact same mineral purity. Choose Powder for instant dissolution in warm morning water, herbal tea, matcha, smoothies, or tooth brushing. Choose Granules for slow-dissolving crystal rituals, gourmet dish finishing, and bone broths.",
  },
  {
    id: "purple-crystal",
    category: "Roasting & Tiers",
    featuredOnHome: true,
    question: "Why does 9X and 12X Bamboo Salt turn purple?",
    answer:
      "On the ninth through twelfth firings, kiln draft and resinous pinewood push temperatures past 1,350°C–1,500°C, melting the salt into glowing lava. As it cools inside the bamboo-clay matrix, natural mineral and sulfur transformations give the hardened stone its prized amethyst-purple hue.",
  },
  {
    id: "daily-usage",
    category: "Powder & Granules",
    featuredOnHome: true,
    question: "How do I use Bamu Bamboo Salt daily?",
    answer:
      "Stir 1/4 teaspoon of 3X or 6X Powder into warm water or finish roasted vegetables with Granules. For higher alkaline support, dissolve 9X or 12X Powder in warm water on an empty stomach or allow a single granule to dissolve slowly on the tongue.",
  },
  {
    id: "wholesale-bulk",
    category: "Orders & Wholesale",
    featuredOnHome: true,
    question: "Do you offer wholesale orders or brand consultations?",
    answer:
      "Yes—visit our Inquiry page to schedule a Calendly trade call with our wholesale desk, or explore our Bulk Orders page for 1 kg pouches, 5 kg buckets, 25 kg drums, and tasting sample kits across 3X, 6X, 9X, and 12X.",
  },
  {
    id: "why-3-year-bamboo",
    category: "Roasting & Tiers",
    question: "Why must the bamboo be harvested at three years old?",
    answer:
      "At three years of growth along mountain ridges, wild bamboo culms reach optimal wall thickness, silica concentration, and mineral sap balance—providing rich botanical electrolytes without burning away too early in the kiln.",
  },
  {
    id: "hwangto-role",
    category: "Roasting & Tiers",
    question: "What does the red Hwangto clay cap contribute during firing?",
    answer:
      "Harvested from iron-rich forest subsoils, Hwangto red mountain clay seals both ends of each packed bamboo trunk to lock in volatile bamboo essence, circulate far-infrared heat evenly, and protect the salt core from external soot.",
  },
  {
    id: "microplastics-free",
    category: "Minerals & Purity",
    question: "Is Bamu Bamboo Salt free from microplastics and heavy metals?",
    answer:
      "Yes. Pinewood kilns sustain temperatures from 800°C up to 1,500°C+, completely volatilizing organic polymers and microplastic traces while refining raw marine crystals. Every batch undergoes independent lab testing for heavy metals and mineral assay compliance.",
  },
  {
    id: "alkaline-ph",
    category: "Minerals & Purity",
    question: "How alkaline is roasted bamboo salt compared to ordinary salt?",
    answer:
      "Refined table salt and standard sea salt typically test neutral to slightly acidic (pH 6.8–7.3). Bamu ranges from 9.6 pH in 3X to 10.4 pH in 6X, 11.2 pH in 9X Master Purple, and 11.6 pH in 12X Sovereign Reserve when dissolved in distilled water.",
  },
  {
    id: "granules-crunch",
    category: "Powder & Granules",
    question: "Can 9X and 12X Granules dissolve in cold drinks too?",
    answer:
      "Granules dissolve slower than Powder, making them ideal for sipping slowly or finishing hot broths and grilled dishes. For iced tonics or smoothies, either dissolve Granules first in a splash of warm water or choose our silky Powder form.",
  },
  {
    id: "shelf-life",
    category: "Orders & Wholesale",
    question: "How should I store Bamu jars and what is their shelf life?",
    answer:
      "Keep lids sealed tightly in a cool, dry pantry away from kettle steam. Because pure kiln-fused bamboo salt contains no moisture-attracting chemical fillers or anti-caking agents, unopened or dry-stored jars maintain potency indefinitely (recommended 5+ years).",
  },
  {
    id: "shipping-coa",
    category: "Orders & Wholesale",
    question: "Do bulk and private-label orders include COAs?",
    answer:
      "Every commercial shipment includes batch-matched Certificates of Analysis covering alkaline pH, trace mineral profile, sieve mesh sizing (Powder vs. Granules), and contaminant screening.",
  },
];
