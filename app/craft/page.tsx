import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Flame, Layers, Leaf, Mountain, Sparkles } from "lucide-react";
import SiteFooter from "@/components/SiteFooter";
import SiteNavbar from "@/components/SiteNavbar";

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
    <div className="flex min-h-screen flex-col bg-[#faf8f0] text-[#14230d]">
      <SiteNavbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0c1907] py-16 text-[#f7f3da] sm:py-24">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2">
          <div className="space-y-5">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#cbe970]">
              Traditional Jugyeom Craft
            </span>
            <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Forged by Forest, Clay & Pinewood Fire
            </h1>
            <p className="text-sm leading-relaxed text-[#cdd4be] sm:text-base">
              Every jar of Bamu begins in quiet coastal salt pans and matures
              over weeks inside emerald bamboo forests—absorbing trace forest
              minerals through repeated high-heat pinewood firings.
            </p>
            <div className="pt-2">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-[#f6efcb] px-6 py-3 text-sm font-semibold text-[#0c1907] transition-colors hover:bg-[#cbe970]"
              >
                Shop 3X, 6X & 9X Salt
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-[#cbe970]/25 bg-[#13260b]">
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
        <div className="mb-12 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4c881c]">
            Five Sacred Stages
          </span>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#14230d]">
            From Sea Salt to Master Purple Fusion
          </h2>
        </div>

        <div className="space-y-5">
          {STAGES.map((stage) => {
            const Icon = stage.icon;
            return (
              <div
                key={stage.step}
                className="flex flex-col gap-5 rounded-3xl border border-[#14230d]/10 bg-white p-6 shadow-xs sm:flex-row sm:items-start sm:p-8"
              >
                <div className="flex shrink-0 items-center gap-3">
                  <span className="text-2xl font-semibold text-[#4c881c] tabular-nums">
                    {stage.step}
                  </span>
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0c1907] text-[#cbe970]">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#14230d]">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4c5d41] sm:text-base">
                    {stage.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
