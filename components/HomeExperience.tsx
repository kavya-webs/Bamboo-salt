"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Droplets,
  Flame,
  Leaf,
  ShieldCheck,
  Sparkles,
  Trees,
} from "lucide-react";
import {
  FIRST_VISIT_ONLY_LOADER,
  INTRO_EVENT,
  INTRO_STORAGE_KEY,
} from "@/lib/introConfig";
import { BAMBOO_SALT_PRODUCTS } from "@/lib/products";
import BambooLoadingScreen from "./BambooLoadingScreen";
import ProductCard from "./ProductCard";
import SiteFooter from "./SiteFooter";
import SiteNavbar from "./SiteNavbar";

type IntroStage = "pending" | "revealing" | "done";

function subscribeIntroStage(callback: () => void) {
  window.addEventListener(INTRO_EVENT, callback);
  return () => {
    window.removeEventListener(INTRO_EVENT, callback);
  };
}

function getIntroStageSnapshot(): IntroStage {
  const val = document.documentElement.dataset.introPending;
  if (val === "1") return "pending";
  if (val === "revealing") return "revealing";
  return "done";
}

function getIntroStageServerSnapshot(): IntroStage {
  return "done";
}

const FAQS = [
  {
    q: "What is the difference between 3X, 6X, and 9X Roasted Bamboo Salt?",
    a: "Each tier indicates how many times sun-dried sea salt is packed into fresh 3-year bamboo trunks, sealed with mineral clay, and roasted over pinewood. 3X (800°C) is light and crisp for daily culinary and oral use; 6X (1,000°C) deepens alkalinity and savory umami; 9X (1,350°C+) undergoes molten purple fusion for maximum mineral synergy and alkaline pH.",
  },
  {
    q: "Should I choose Powder or Granules?",
    a: "Choose Powder if you want instant dissolution in warm water, tea, smoothies, baking, or gentle tooth brushing. Choose Granules if you prefer crunchy finishing crystals for plating dishes, simmering broths, or slow-dissolving mineral rituals.",
  },
  {
    q: "Why does 9X Roasted Bamboo Salt turn purple?",
    a: "On the ninth firing, pinewood resin raises kiln temperatures above 1,350°C—past the melting point of salt. As the molten salt cools and solidifies inside the bamboo ash matrix, natural mineral transformations give the core crystals their prized amethyst-purple hue.",
  },
  {
    q: "Is bamboo salt pure and free from microplastics?",
    a: "Yes. Every batch begins with traditional solar-evaporated sea salt cured for 3 years to drain bittern, then purified across repeated high-temperature firings inside natural clay and bamboo with zero bleaching or synthetic additives.",
  },
];

export default function HomeExperience() {
  const introStage = useSyncExternalStore(
    subscribeIntroStage,
    getIntroStageSnapshot,
    getIntroStageServerSnapshot
  );
  const [replayKey, setReplayKey] = useState(0);

  const showLoader = introStage !== "done";
  const revealed = introStage !== "pending";

  const handleRevealStart = () => {
    if (FIRST_VISIT_ONLY_LOADER) {
      try {
        localStorage.setItem(INTRO_STORAGE_KEY, "1");
      } catch {
        // Ignore storage restrictions
      }
    }
    document.documentElement.dataset.introPending = "revealing";
    window.dispatchEvent(new Event(INTRO_EVENT));
  };

  const handleComplete = () => {
    delete document.documentElement.dataset.introPending;
    window.dispatchEvent(new Event(INTRO_EVENT));
  };

  const handleReplay = () => {
    document.documentElement.dataset.introPending = "1";
    setReplayKey((prev) => prev + 1);
    window.dispatchEvent(new Event(INTRO_EVENT));
  };

  return (
    <>
      {showLoader && (
        <BambooLoadingScreen
          key={replayKey}
          onRevealStart={handleRevealStart}
          onComplete={handleComplete}
        />
      )}

      <div
        className={`site-main-shell flex min-h-screen flex-col bg-[#faf8f0] text-[#14230d] transition-all duration-700 ease-out ${
          revealed ? "opacity-100 scale-100" : "opacity-0 scale-[0.97]"
        }`}
      >
        <SiteNavbar onReplayIntro={handleReplay} />

        {/* 1. Sunlit Bamboo Forest Hero */}
        <section className="relative overflow-hidden bg-[#0c1907] text-[#f7f3da]">
          <div className="absolute inset-0">
            <Image
              src="/images/forest-backdrop.webp"
              alt="Sunlit emerald bamboo forest"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0c1907]/75 via-[#0c1907]/55 to-[#0c1907]" />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 28% 18%, rgba(203,233,112,0.22) 0%, rgba(12,25,7,0) 55%)",
              }}
            />
          </div>

          <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-10 px-5 py-20 sm:px-8 sm:py-28 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#cbe970]/30 bg-[#14290b]/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#cbe970] backdrop-blur-xs">
                <Trees className="h-3.5 w-3.5" />
                Wild Bamboo • Pinewood Kiln Roasted
              </span>

              <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight text-[#f8f4df] sm:text-5xl lg:text-6xl">
                Sacred Fire. Wild Bamboo.{" "}
                <span className="text-[#cbe970]">Pure Mineral Salt.</span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#dce2c8] sm:text-lg">
                Sun-dried West Sea solar salt sealed inside 3-year bamboo culms
                with Hwangto clay and roasted three, six, or nine times over
                pinewood. Choose silky <strong>Powder</strong> or crisp{" "}
                <strong>Granules</strong> inside each roast.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href="#collection"
                  className="inline-flex items-center gap-2 rounded-full bg-[#f6efcb] px-6 py-3.5 text-sm font-semibold text-[#0c1907] shadow-lg transition-all hover:bg-[#cbe970]"
                >
                  Explore 3X, 6X & 9X Salt
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/craft"
                  className="inline-flex items-center gap-2 rounded-full border border-[#cbe970]/35 bg-[#11230a]/70 px-6 py-3.5 text-sm font-semibold text-[#f7f3da] backdrop-blur-xs transition-colors hover:border-[#cbe970] hover:text-[#cbe970]"
                >
                  Discover the Craft
                </Link>
              </div>
            </div>

            {/* Hero Feature Highlight Card */}
            <div className="w-full max-w-md rounded-3xl border border-[#cbe970]/25 bg-[#102109]/80 p-6 backdrop-blur-md">
              <div className="mb-4 flex items-center justify-between border-b border-[#cbe970]/15 pb-3">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#cbe970]">
                  Three Roasts • Two Forms
                </span>
                <span className="rounded-full bg-[#cbe970]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#cbe970]">
                  Small Batch
                </span>
              </div>
              <div className="space-y-3.5 text-sm">
                <div className="flex items-center justify-between rounded-2xl bg-[#18300e]/75 px-4 py-3">
                  <div>
                    <p className="font-semibold text-[#f8f4df]">3X Roasted</p>
                    <p className="text-xs text-[#b9c6a3]">800°C • Everyday Balance</p>
                  </div>
                  <span className="text-xs font-semibold text-[#cbe970]">
                    Powder / Granules
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-2xl bg-[#18300e]/75 px-4 py-3">
                  <div>
                    <p className="font-semibold text-[#f8f4df]">6X Roasted</p>
                    <p className="text-xs text-[#b9c6a3]">1,000°C • Cellular Vitality</p>
                  </div>
                  <span className="text-xs font-semibold text-[#cbe970]">
                    Powder / Granules
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-[#cbe970]/30 bg-[#1e3a12]/80 px-4 py-3">
                  <div>
                    <p className="font-semibold text-[#f8f4df]">
                      9X Master Purple
                    </p>
                    <p className="text-xs text-[#b9c6a3]">
                      1,350°C+ • Molten Fusion
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#cbe970]">
                    Powder / Granules
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Trust Ribbon */}
          <div className="relative border-t border-[#cbe970]/15 bg-[#091405]/85">
            <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-5 py-4 text-xs text-[#cdd5bc] sm:grid-cols-4 sm:px-8">
              <div className="flex items-center gap-2">
                <Leaf className="h-4 w-4 text-[#cbe970]" />
                <span>3-Year Wild Bamboo</span>
              </div>
              <div className="flex items-center gap-2">
                <Flame className="h-4 w-4 text-[#cbe970]" />
                <span>Pinewood Kiln Fired</span>
              </div>
              <div className="flex items-center gap-2">
                <Droplets className="h-4 w-4 text-[#cbe970]" />
                <span>Alkaline pH 9.6 – 11.2</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#cbe970]" />
                <span>Zero Bleach or Microplastics</span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. The 3 Main Products Collection */}
        <section id="collection" className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4c881c]">
                Signature Collection
              </span>
              <h2 className="text-3xl font-semibold tracking-tight text-[#14230d] sm:text-4xl">
                Three Sacred Roasts, Crafted to Order
              </h2>
              <p className="text-sm leading-relaxed text-[#4c5d41] sm:text-base">
                Every roast is available in both <strong>Powder</strong> and{" "}
                <strong>Granules</strong> directly inside each listing below.
              </p>
            </div>
            <Link
              href="/shop"
              className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-[#2e5810] transition-colors hover:text-[#0c1907]"
            >
              Compare All Specs
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-7 lg:grid-cols-3">
            {BAMBOO_SALT_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* 3. Powder vs Granules Form Guide */}
        <section
          id="forms"
          className="border-y border-[#14230d]/10 bg-[#f2efe1] py-20"
        >
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
            <div className="mb-10 max-w-2xl space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4c881c]">
                Choose Your Texture
              </span>
              <h2 className="text-3xl font-semibold tracking-tight text-[#14230d]">
                Powder Form vs. Granules Form
              </h2>
              <p className="text-sm leading-relaxed text-[#4c5d41] sm:text-base">
                All three roasts (3X, 6X, and 9X) carry identical mineral
                potency across both forms—select the texture that fits your
                daily ritual.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-[#14230d]/10 bg-white p-8 shadow-xs">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#e9f2d6] px-3 py-1 text-xs font-semibold text-[#284c0e]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Powder Form
                </div>
                <h3 className="text-xl font-semibold text-[#14230d]">
                  Silky Micro-Milled Dispersion
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4c5d41]">
                  Stone-milled to dissolve effortlessly in seconds—zero grit,
                  smooth mineral resonance.
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-[#2c3f21]">
                  <li>• Morning warm mineral water, lemon elixirs & matcha</li>
                  <li>• Daily remineralizing tooth & gum care</li>
                  <li>• Seamless blending in dressings, soups & baking</li>
                </ul>
              </div>

              <div className="rounded-3xl border border-[#14230d]/10 bg-white p-8 shadow-xs">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#0c1907] px-3 py-1 text-xs font-semibold text-[#f6efcb]">
                  <Flame className="h-3.5 w-3.5 text-[#cbe970]" />
                  Granules Form
                </div>
                <h3 className="text-xl font-semibold text-[#14230d]">
                  Crisp Hand-Cracked Crystals
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4c5d41]">
                  Natural kiln-forged shards prized for slow dissolution, tactile
                  crunch, and dramatic plating.
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-[#2c3f21]">
                  <li>• Traditional slow-melt crystal wellness practice</li>
                  <li>• Finishing roasted vegetables, steaks & artisan bread</li>
                  <li>• Bone broths, herbal infusions & traditional ferments</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Craft Progression Banner */}
        <section className="relative overflow-hidden bg-[#0c1907] py-20 text-[#f7f3da]">
          <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2">
            <div className="space-y-5">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#cbe970]">
                Hwangto Clay & Pinewood Fire
              </span>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Up to 30 Days of Transformation Inside Wild Bamboo
              </h2>
              <p className="text-sm leading-relaxed text-[#cdd4be] sm:text-base">
                True bamboo salt cannot be rushed. Starting with three-year
                sun-dried West Sea solar salt, our artisans pack each batch into
                fresh bamboo tubes, cap them with iron-rich red clay, and fire
                them with pinewood until impurities burn away and forest minerals
                fuse into the crystals.
              </p>

              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="rounded-2xl border border-[#cbe970]/20 bg-[#15290d] p-4">
                  <p className="text-lg font-semibold text-[#cbe970]">3X</p>
                  <p className="mt-0.5 text-xs text-[#cdd4be]">800°C • 9 Days</p>
                </div>
                <div className="rounded-2xl border border-[#cbe970]/20 bg-[#15290d] p-4">
                  <p className="text-lg font-semibold text-[#cbe970]">6X</p>
                  <p className="mt-0.5 text-xs text-[#cdd4be]">1,000°C • 18 Days</p>
                </div>
                <div className="rounded-2xl border border-[#cbe970]/35 bg-[#1c3611] p-4">
                  <p className="text-lg font-semibold text-[#cbe970]">9X</p>
                  <p className="mt-0.5 text-xs text-[#cdd4be]">1,350°C+ • Purple</p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/craft"
                  className="inline-flex items-center gap-2 rounded-full bg-[#f6efcb] px-6 py-3 text-sm font-semibold text-[#0c1907] transition-colors hover:bg-[#cbe970]"
                >
                  Read the Full Firing Process
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-[#cbe970]/20 bg-[#13260b]">
              <Image
                src="/images/craft-kiln.webp"
                alt="Traditional bamboo trunks packed with sea salt and red clay in pinewood kiln"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* 5. Bulk / Wholesale CTA & FAQ */}
        <section className="mx-auto w-full max-w-6xl px-5 pt-16 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#14230d]/10 bg-[#f2efe1] p-7 sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-xl space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4c881c]">
                Restaurants • Clinics • Retailers
              </span>
              <h2 className="text-2xl font-semibold tracking-tight text-[#14230d] sm:text-3xl">
                Ordering Bamboo Salt in Bulk?
              </h2>
              <p className="text-sm leading-relaxed text-[#4c5d41]">
                Request wholesale pricing, sample kits, and 1 kg–25 kg packaging
                across 3X, 6X, and 9X Powder or Granules.
              </p>
            </div>
            <Link
              href="/bulk-orders"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#0c1907] px-6 py-3.5 text-sm font-semibold text-[#f6efcb] transition-colors hover:bg-[#1e3a12]"
            >
              Bulk Order Inquiry
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* 6. FAQ */}
        <section className="mx-auto w-full max-w-4xl px-5 py-20 sm:px-8">
          <div className="mb-10 text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4c881c]">
              Questions & Rituals
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#14230d]">
              Everything About Bamboo Salt
            </h2>
          </div>

          <div className="space-y-4">
            {FAQS.map((item) => (
              <div
                key={item.q}
                className="rounded-2xl border border-[#14230d]/10 bg-white p-6 shadow-xs"
              >
                <h3 className="text-base font-semibold text-[#14230d]">
                  {item.q}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4c5d41]">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        <SiteFooter />
      </div>
    </>
  );
}
