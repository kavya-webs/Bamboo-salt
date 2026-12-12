import type { Metadata } from "next";
import { BambooNodeDivider } from "@/components/BambooSaltMotifs";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import ShopClient from "@/components/ShopClient";

export const metadata: Metadata = {
  title: "Shop Bamboo Salt — Bamu",
  description:
    "Shop 3X, 6X, 9X, and 12X Roasted Bamboo Salt in Powder or Granules form.",
};

export default function ShopPage() {
  return (
    <PageShell topTheme="dark">
      <PageHero
        eyebrow="Bamu Apothecary"
        title="Roasted Bamboo Salt Collection"
        description="Four signature roast levels—3X, 6X, 9X Master Purple, and 12X Sovereign Reserve—each available in silky Powder or crisp Granules inside every listing."
        backgroundImage="/images/product-9x.webp"
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-14 sm:px-8">
        <BambooNodeDivider className="mb-10" />
        <ShopClient />
      </main>
    </PageShell>
  );
}
