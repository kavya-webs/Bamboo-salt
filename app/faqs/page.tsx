import type { Metadata } from "next";
import { BambooNodeDivider } from "@/components/BambooSaltMotifs";
import FaqPageClient from "@/components/FaqPageClient";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import { BAMU_FAQS } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Frequently Asked Questions — Bamu Bamboo Salt",
  description:
    "Explore detailed answers on 3X, 6X, 9X, and 12X roasted bamboo salt, Powder vs. Granules forms, alkaline pH (9.6–11.6), microplastic-free kiln purity, and wholesale orders.",
  keywords: [
    "bamboo salt FAQ",
    "9X roasted bamboo salt",
    "bamboo salt powder vs granules",
    "bamboo salt alkaline pH",
  ],
};

export default function FaqsPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: BAMU_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <PageShell topTheme="dark">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <PageHero
        eyebrow="Knowledge Base"
        title="Frequently Asked Questions"
        description="Everything about our pinewood kiln roasting tiers (3X, 6X, 9X, 12X), Powder versus Granules textures, alkaline trace chemistry, and bulk ordering."
      />

      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-14 sm:px-8 sm:py-16">
        <BambooNodeDivider className="mb-10" />
        <FaqPageClient />
      </main>
    </PageShell>
  );
}
