import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  Flame,
  Leaf,
  ShieldCheck,
  Trees,
} from "lucide-react";
import { BambooNodeDivider } from "@/components/BambooSaltMotifs";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "About Bamu — Company Profile & Heritage Bamboo Salt House",
  description:
    "Discover Bamu's company profile, wild 3-year bamboo forestry, traditional earthen pinewood kilns, and lab-verified alkaline bamboo salt production up to 12X.",
};

const METRICS = [
  { value: "3 Years", label: "Wild Bamboo Maturity Before Harvest" },
  { value: "1,500°C+", label: "Peak Pinewood Resonance Kiln Temperature" },
  { value: "3X – 12X", label: "Full Multi-Roast Spectrum (Powder & Granules)" },
  { value: "11.6 pH", label: "Maximum Alkaline Mineral Density (12X Tier)" },
];

const PILLARS = [
  {
    icon: Trees,
    title: "Selective Wild Bamboo Harvesting",
    body: "We harvest only mature three-year wild mountain bamboo culms every autumn, preserving dense grove rhizomes while maximizing natural silica and plant minerals.",
  },
  {
    icon: Flame,
    title: "Traditional Pinewood Kiln Architecture",
    body: "Hand-built earthen chambers fueled exclusively with resinous red pinewood deliver unmatched thermal depth—never electric elements or chemical accelerators.",
  },
  {
    icon: ShieldCheck,
    title: "Independent Lab Verification",
    body: "Every roast lot is third-party screened for heavy metals, microplastic freedom, trace mineral spectrum, and alkaline pH accuracy across Powder and Granules.",
  },
  {
    icon: Leaf,
    title: "Apothecary & Culinary Stewardship",
    body: "From morning warm-water mineral tonics to Michelin-starred finishing crystals, Bamu serves both home apothecaries and commercial hospitality partners worldwide.",
  },
];

export default function AboutPage() {
  return (
    <PageShell topTheme="dark">
      <PageHero
        eyebrow="Company Profile & Heritage"
        title="Bringing Sacred Bamboo & Fire Alchemy to Modern Vitality"
        description="Bamu is a specialty roasted bamboo salt house uniting centuries-old Korean Jugyeom craftsmanship with transparent laboratory purity."
        align="center"
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-14 sm:px-8 sm:py-18">
        {/* Metrics Bar */}
        <div className="grid gap-4 rounded-3xl border border-[#a1b18c]/30 bg-[#304e42] p-7 text-[#f4f3ee] sm:grid-cols-2 lg:grid-cols-4">
          {METRICS.map((item) => (
            <div key={item.value} className="space-y-1">
              <p className="text-2xl font-bold tracking-tight text-[#dad7ce] sm:text-3xl">
                {item.value}
              </p>
              <p className="text-xs leading-relaxed text-[#a1b18c]">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* Company Story Grid */}
        <section className="mt-14 grid items-center gap-10 lg:grid-cols-12">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#304e42]/15 bg-[#304e42] shadow-md lg:col-span-6">
            <Image
              src="/images/craft-kiln.webp"
              alt="Bamu pinewood kiln bamboo salt roasting house"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="space-y-5 lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#52805a]">
              <Award className="h-4 w-4" />
              Who We Are
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-[#304e42]">
              Patient Craftsmanship Guided by Fire, Clay, and Time
            </h2>
            <p className="text-sm leading-relaxed text-[#355a42] sm:text-base">
              Founded around traditional bamboo forests and solar salt pans,
              Bamu preserves the authentic multi-firing method known as Jugyeom.
              Sun-dried West Sea crystals cured for 36 months are packed tightly
              into hollow wild bamboo, sealed with red Hwangto mountain clay,
              and roasted repeatedly inside pinewood kilns.
            </p>
            <p className="text-sm leading-relaxed text-[#355a42] sm:text-base">
              Whether crafted for everyday seasoning (3X and 6X) or pushed past
              1,350°C–1,500°C into molten amethyst-purple fusion (9X and 12X),
              every crystal is inspected and milled cleanly into both{" "}
              <strong>Powder</strong> and <strong>Granules</strong> without a
              single flow agent or bleach.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/craft"
                className="inline-flex items-center gap-2 rounded-full bg-[#304e42] px-6 py-3 text-xs font-semibold text-[#f4f3ee] transition-colors hover:bg-[#355a42]"
              >
                Explore Our 9-Stage Craft
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/insights"
                className="inline-flex items-center gap-2 rounded-full border border-[#304e42]/20 px-6 py-3 text-xs font-semibold text-[#304e42] transition-colors hover:border-[#52805a]"
              >
                Read Kiln Research Insights
              </Link>
            </div>
          </div>
        </section>

        <BambooNodeDivider className="my-14" />

        {/* Four Company Pillars */}
        <section>
          <div className="mb-8 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#52805a]">
              Operating Principles
            </span>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#304e42] sm:text-3xl">
              Four Standards Behind Every Jar
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-3xl border border-[#304e42]/12 bg-white p-7 shadow-xs"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#304e42] text-[#dad7ce]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#304e42]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#355a42]">
                    {pillar.body}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#a1b18c]/35 bg-[#304e42] p-8 text-[#f4f3ee] sm:flex-row sm:items-center">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#a1b18c]">
              <CheckCircle2 className="h-4 w-4" />
              Retail & Trade Partnerships
            </div>
            <h3 className="text-2xl font-semibold tracking-tight">
              Shop the Collection or Schedule a Trade Briefing
            </h3>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#dad7ce] px-6 py-3 text-sm font-semibold text-[#304e42] transition-colors hover:bg-[#a1b18c]"
            >
              Visit Shop
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/inquiry"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#dad7ce]/35 px-6 py-3 text-sm font-semibold text-[#f4f3ee] transition-colors hover:bg-white/10"
            >
              <Calendar className="h-4 w-4" />
              Book Consultation
            </Link>
          </div>
        </div>
      </main>
    </PageShell>
  );
}
