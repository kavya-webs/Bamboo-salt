import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Flame, Layers, Leaf, Mountain, Sparkles } from "lucide-react";
import {
  BambooNodeDivider,
  BambooStalkDecor,
  SaltCrystalCluster,
} from "@/components/BambooSaltMotifs";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Our Craft — Bamu Bamboo Salt",
  description:
    "Discover the 5-stage traditional Jugyeom firing ritual behind Bamu 3X, 6X, and 9X Roasted Bamboo Salt.",
};

const STAGES = [
  {
    step: "01",
    title: "West Sea Solar Harvest & 3-Year Curing",
    description:
      "We begin with natural mineral-rich sea salt evaporated by sun and wind along tidal flats, then aged three years so bitter bittern drains away naturally.",
    icon: Sparkles,
  },
  {
    step: "02",
    title: "Mature 3-Year Wild Bamboo Culms",
    description:
      "Salt is hand-tamped tightly into hollow sections of three-year-old wild bamboo, prized for dense silica, amino acids, and sweet aromatic sap.",
    icon: Leaf,
  },
  {
    step: "03",
    title: "Hwangto Red-Clay Sealing",
    description:
      "Each bamboo cylinder is capped with mineral-rich Hwangto yellow-red mountain clay harvested deep in unpolluted forest ridges.",
    icon: Mountain,
  },
  {
    step: "04",
    title: "Pinewood Kiln Roasting (3X, 6X, 9X)",
    description:
      "Stacked inside an earthen kiln and fired solely with resinous red pinewood. The bamboo burns completely away, leaving dense salt pillars that are crushed, repacked into fresh bamboo, and roasted again—three, six, or nine times.",
    icon: Flame,
  },
  {
    step: "05",
    title: "Molten Purple Fusion & Milling",
    description:
      "On the ninth firing, pine resin ignites temperatures past 1,350°C—melting the salt like glowing lava into rare purple crystals, then sorted into hand-cracked Granules or stone-milled Powder.",
    icon: Layers,
  },
];

export default function CraftPage() {
  return (
    <PageShell topTheme="dark">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#a1b18c]/25 bg-[#304e42] pb-16 pt-28 text-[#f4f3ee] sm:pb-20 sm:pt-32">
        <BambooStalkDecor
          tone="dark"
          side="left"
          className="absolute -bottom-8 -left-6 h-64 w-44 opacity-25"
        />
        <SaltCrystalCluster
          tone="dark"
          className="absolute right-8 top-20 h-20 w-20 opacity-40"
        />
        <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2">
          <div className="space-y-5">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a1b18c]">
              Traditional Jugyeom Craft
            </span>
            <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Forged by Forest, Clay & Pinewood Fire
            </h1>
            <p className="text-sm leading-relaxed text-[#dad7ce] sm:text-base">
              Every jar of Bamu begins in quiet coastal salt pans and matures
              over weeks inside emerald bamboo forests—absorbing trace forest
              minerals through repeated high-heat pinewood firings.
            </p>
            <div className="pt-2">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-[#dad7ce] px-6 py-3 text-sm font-semibold text-[#304e42] transition-colors hover:bg-[#a1b18c]"
              >
                Shop 3X, 6X, 9X & 12X Salt
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-[#a1b18c]/30 bg-[#355a42]">
            <Image
              src="/images/craft-kiln.webp"
              alt="Bamboo trunks packed with sea salt and red clay in pinewood kiln"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* 5 Stages */}
      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-16 sm:px-8 sm:py-20">
        <BambooNodeDivider className="mb-10" />
        <div className="mb-12 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#52805a]">
            Five Sacred Stages
          </span>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#304e42]">
            From Sea Salt to Master Purple Fusion
          </h2>
        </div>

        <div className="space-y-5">
          {STAGES.map((stage) => {
            const Icon = stage.icon;
            return (
              <div
                key={stage.step}
                className="flex flex-col gap-5 rounded-3xl border border-[#304e42]/12 bg-white p-6 shadow-xs sm:flex-row sm:items-start sm:p-8"
              >
                <div className="flex shrink-0 items-center gap-3">
                  <span className="text-2xl font-semibold text-[#52805a] tabular-nums">
                    {stage.step}
                  </span>
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#304e42] text-[#dad7ce]">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#304e42]">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#355a42] sm:text-base">
                    {stage.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </PageShell>
  );
}
