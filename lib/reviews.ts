export type BuyerType = "retail" | "bulk";

export interface CustomerReview {
  id: string;
  name: string;
  buyerType: BuyerType;
  locationOrRole: string;
  productBought: string;
  rating: 1 | 2 | 3 | 4 | 5;
  review: string;
  createdAt: string;
  photos: string[];
}

export const ALLOWED_REVIEW_PRODUCTS = [
  "12X Sovereign Reserve — Powder",
  "12X Sovereign Reserve — Granules",
  "9X Master Purple — Powder",
  "9X Master Purple — Granules",
  "6X Roasted — Powder",
  "6X Roasted — Granules",
  "3X Roasted — Powder",
  "3X Roasted — Granules",
  "Bulk / Wholesale Kiln Order (5 kg+)",
] as const;

export const SEEDED_REVIEWS: CustomerReview[] = [
  {
    id: "rev-1",
    name: "Elena Rostova",
    buyerType: "retail",
    locationOrRole: "Seattle, WA",
    productBought: "12X Sovereign Reserve — Powder",
    rating: 5,
    review:
      "Noticeably smoother on the palate than regular sea salt or even standard 9X. Half a pinch of 12X Powder in warm morning water dissolves cleanly with zero bitter bite.",
    createdAt: "2026-12-09",
    photos: ["/images/product-12x.webp"],
  },
  {
    id: "rev-2",
    name: "Chef Marcus Tan",
    buyerType: "bulk",
    locationOrRole: "Kuro Hearth Kitchen • 25 kg Drum Buyer",
    productBought: "Bulk / Wholesale Kiln Order (5 kg+)",
    rating: 5,
    review:
      "We switched our broth station and charcoal plating to Bamu 6X Granules and 9X Powder via wholesale dispatch. Consistent roast aroma across every lot and COA sheets arrived right on schedule.",
    createdAt: "2026-12-06",
    photos: ["/images/process-05-grade.webp"],
  },
  {
    id: "rev-3",
    name: "Soojin Hwang",
    buyerType: "retail",
    locationOrRole: "Austin, TX",
    productBought: "9X Master Purple — Granules",
    rating: 5,
    review:
      "The amethyst crystals dissolve slowly with subtle toasted umami warmth. Having both Powder and Granules selectable directly on each tier makes restocking effortless.",
    createdAt: "2026-12-02",
    photos: ["/images/product-9x.webp"],
  },
  {
    id: "rev-4",
    name: "Dr. Hannah Lindqvist",
    buyerType: "bulk",
    locationOrRole: "Nordic Mineral Apothecary • 10 kg Pouches",
    productBought: "Bulk / Wholesale Kiln Order (5 kg+)",
    rating: 5,
    review:
      "Our clinic stocks 9X and 12X exclusively because clients ask for microplastic-free high-pH mineral salt. Packaging arrived vacuum-sealed in foil pouches with verified pH assays.",
    createdAt: "2026-11-28",
    photos: [],
  },
  {
    id: "rev-5",
    name: "Daniel Okafor",
    buyerType: "retail",
    locationOrRole: "Brooklyn, NY",
    productBought: "6X Roasted — Granules",
    rating: 5,
    review:
      "Crisp smoky mineral crunch over roasted vegetables and soft-boiled eggs. Moved up to 6X from 3X and the hearth depth is remarkable.",
    createdAt: "2026-11-22",
    photos: ["/images/product-6x.webp"],
  },
];
