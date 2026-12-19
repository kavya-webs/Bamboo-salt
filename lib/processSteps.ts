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
    title: "Cut & Harvest",
    subtitle: "Felling 3-Year Wild Bamboo & Curing Sea Salt",
    description:
      "At dawn inside wild mountain groves, artisans harvest mature three-year-old emerald bamboo culms cleanly at their base and pair them with 3-year sun-cured West Sea solar salt.",
    meta: "Bamboo Harvest • 3-Year Cured Salt",
    image: "/images/process-01-cut.webp",
    imageAlt:
      "Artisan cutting down thick mature 3-year green bamboo stalks inside a sunlit misty forest",
    align: "left",
    threshold: 0.12,
  },
  {
    step: "02",
    title: "Pack & Clay-Seal",
    subtitle: "Hand-Tamped Salt & Hwangto Mountain Red Clay",
    description:
      "Cured sea salt crystals are packed tightly inside the freshly cut hollow bamboo cylinders and sealed airtight with iron-rich red Hwangto clay.",
    meta: "Hand-Tamped • Hwangto Clay Seal",
    image: "/images/process-02-pack.webp",
    imageAlt: "Hollow green bamboo trunks tightly packed with white sea salt and red mountain clay caps",
    align: "right",
    threshold: 0.31,
  },
  {
    step: "03",
    title: "Roast in Pinewood",
    subtitle: "Multi-Cycle Firing Inside Earthen Kilns",
    description:
      "Clay-sealed bamboo trunks are stacked inside pinewood-fed earthen kilns at 800°C–1,000°C. As bamboo burns completely away, the remaining salt columns are crushed, repacked into fresh bamboo, and roasted repeatedly.",
    meta: "800°C–1,000°C • Pinewood Kiln",
    image: "/images/craft-kiln.webp",
    imageAlt: "Bamboo cylinders packed with salt and red clay caps inside a blazing pinewood kiln",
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
