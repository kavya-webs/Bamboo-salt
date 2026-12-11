export interface ProcessStepData {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  meta: string;
  image: string;
  imageAlt: string;
  align: "left" | "right";
  threshold: number;
}

export const BAMBU_PROCESS_STEPS: ProcessStepData[] = [
  {
    step: "01",
    title: "Harvest & Cure",
    subtitle: "West Sea Solar Salt & 3-Year Wild Bamboo",
    description:
      "Tidal sea salt is sun-dried and aged three years to drain bitter bittern, then paired with late-autumn 3-year-old bamboo trunks rich in natural silica and sap.",
    meta: "3-Year Cured Salt • Mature Bamboo",
    image: "/images/process-01-harvest.webp",
    imageAlt: "Sun-dried sea salt crystals beside freshly cut green 3-year bamboo stalks",
    align: "left",
    threshold: 0.12,
  },
  {
    step: "02",
    title: "Pack & Clay-Seal",
    subtitle: "Air-Tight Bamboo Compression & Hwangto Mountain Clay",
    description:
      "Aged sea salt is hand-tamped tightly into hollow bamboo cylinders with zero air pockets, then capped airtight with iron-rich Hwangto mountain red clay.",
    meta: "Zero Air Pockets • Hwangto Clay Seal",
    image: "/images/process-02-pack.webp",
    imageAlt: "Hollow green bamboo trunks tightly packed with white sea salt and red mountain clay caps",
    align: "right",
    threshold: 0.31,
  },
  {
    step: "03",
    title: "Eight-Fold Fire",
    subtitle: "8 Kiln Cycles Over Resinous Pinewood",
    description:
      "Stacked inside earthen kilns and fired solely with dried Korean pinewood at 800°C–1,000°C. Each cycle burns away the bamboo, leaving salt pillars that are crushed, repacked into fresh bamboo, and re-roasted eight times.",
    meta: "800°C–1,000°C • 8 Consecutive Firings",
    image: "/images/craft-kiln.webp",
    imageAlt: "Bamboo cylinders packed with salt and red clay caps inside a pinewood kiln",
    align: "left",
    threshold: 0.50,
  },
  {
    step: "04",
    title: "Molten Fusion",
    subtitle: "The 9th Inferno Roast at 1,350°C–1,700°C",
    description:
      "On the ninth firing, pine resin surges kiln heat past 1,350°C. Bamboo, clay minerals, and salt melt together like glowing volcanic lava before cooling into solid amethyst-purple Bamboo Salt Stone.",
    meta: "1,350°C+ Lava Stage • Purple Fusion",
    image: "/images/process-04-molten.webp",
    imageAlt: "Glowing molten salt lava inside a dark furnace solidifying into purple bamboo salt stone",
    align: "right",
    threshold: 0.69,
  },
  {
    step: "05",
    title: "Crush & Grade",
    subtitle: "Hand-Cracked Granules & Stone-Milled Powder",
    description:
      "Cooled purple salt stones are shattered and precision-graded into crisp hand-cracked Granules or silky Powder—delivering 11.2 alkaline pH and 80+ bio-available trace minerals.",
    meta: "11.2 Alkaline pH • Powder & Granules",
    image: "/images/process-05-grade.webp",
    imageAlt: "Raw purple bamboo salt stone pieces alongside sparkling granules and fine lavender powder",
    align: "left",
    threshold: 0.87,
  },
];
