import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Leaf, ShieldCheck, Trees } from "lucide-react";
import SiteFooter from "@/components/SiteFooter";
import SiteNavbar from "@/components/SiteNavbar";

export const metadata: Metadata = {
  title: "About Bamu — Forest-Born Mineral Salt",
  description:
    "Learn about Bamu's commitment to pure small-batch roasted bamboo salt, sustainable bamboo harvesting, and uncompromising purity.",
};

const PILLARS = [
  {
    icon: Trees,
    title: "Selective Wild Harvesting",
    body: "We harvest only mature three-year bamboo culms during late autumn when mineral density peaks and forest regrowth thrives naturally.",
  },
  {
    icon: Leaf,
    title: "Small-Batch Forest Kilns",
    body: "Every batch of 3X, 6X, and 9X salt is tended continuously around earthen pinewood kilns—never industrially flash-dried or chemically whitened.",
  },
  {
    icon: ShieldCheck,
    title: "Zero Additives or Microplastics",
    body: "High-temperature roasting burns off volatile organics while leaving pure alkaline electrolytes—never anti-caking agents, bleach, or flow fillers.",
  },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#faf8f0] text-[#14230d]">
      <SiteNavbar />

      <section className="relative overflow-hidden bg-[#0c1907] py-16 text-[#f7f3da] sm:py-24">
        <div className="absolute inset-0">
          <Image
            src="/images/forest-backdrop.webp"
            alt="Bamu emerald bamboo forest"
            fill
            sizes="100vw"
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0c1907]/70 to-[#0c1907]" />
        </div>

        <div className="relative mx-auto w-full max-w-4xl px-5 text-center sm:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#cbe970]">
            The Bamu Philosophy
          </span>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
            Bringing Ancient Forest Alchemy to Everyday Rituals
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#cdd4be] sm:text-base">
            Bamu was founded on a simple conviction: the salt you put into your
            body every morning should nourish like a living mineral tonic—clean,
            alkaline, and touched only by bamboo, clay, and pinewood fire.
          </p>
        </div>
      </section>

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-7 md:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-3xl border border-[#14230d]/10 bg-white p-7 shadow-xs"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0c1907] text-[#cbe970]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-semibold text-[#14230d]">
                  {pillar.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#4c5d41]">
                  {pillar.body}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#14230d]/10 bg-[#f2efe1] p-8 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#3b6e12]">
              <CheckCircle2 className="h-4 w-4" />
              Ready to Experience Bamu?
            </div>
            <h3 className="text-2xl font-semibold tracking-tight text-[#14230d]">
              Explore 3X, 6X, and 9X in Powder or Granules
            </h3>
          </div>
          <Link
            href="/shop"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#0c1907] px-6 py-3.5 text-sm font-semibold text-[#f6efcb] transition-colors hover:bg-[#1e3a12]"
          >
            Visit the Shop
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
