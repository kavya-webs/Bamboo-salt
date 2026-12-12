import type { Metadata } from "next";
import { BambooNodeDivider } from "@/components/BambooSaltMotifs";
import InsightsClient from "@/components/InsightsClient";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Insights & Kiln Journal — Bamu Bamboo Salt",
  description:
    "Research-backed articles on 9X and 12X purple bamboo salt alchemy, Hwangto clay sealing, Powder vs. Granules daily rituals, alkaline pH science, and culinary umami pairings.",
  keywords: [
    "bamboo salt blog",
    "Jayeom bamboo salt research",
    "9X purple bamboo salt benefits",
    "alkaline mineral salt guide",
    "cooking with bamboo salt",
  ],
  openGraph: {
    title: "Bamu Insights — The Science & Craft of Roasted Bamboo Salt",
    description:
      "Deep dives into 1,500°C pinewood kiln roasting, trace mineral alkalinity, and daily salt rituals.",
    type: "website",
  },
};

export default function InsightsPage() {
  return (
    <PageShell topTheme="dark">
      <PageHero
        eyebrow="Bamu Editorial & SEO Journal"
        title="Insights Into Bamboo, Clay & Sacred Fire"
        description="Explore the chemistry, Korean culinary heritage, and restorative daily rituals behind our 3X, 6X, 9X, and 12X Roasted Bamboo Salt."
        backgroundImage="/images/craft-kiln.webp"
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-14 sm:px-8 sm:py-16">
        <BambooNodeDivider className="mb-10" />
        <InsightsClient />
      </main>
    </PageShell>
  );
}
