import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BAMBOO_SALT_PRODUCTS } from "@/lib/products";
import { BambooStalkDecor, SaltCrystalCluster } from "./BambooSaltMotifs";
import MinimalistProductCard from "./MinimalistProductCard";
import RoastJourneyInteractive from "./RoastJourneyInteractive";

export default function ProductShowcaseSection() {
  const roast6x = BAMBOO_SALT_PRODUCTS.find((p) => p.roastLevel === 6);
  const roast9x = BAMBOO_SALT_PRODUCTS.find((p) => p.roastLevel === 9);
  const roast12x = BAMBOO_SALT_PRODUCTS.find((p) => p.roastLevel === 12);

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="relative scroll-mt-20 overflow-hidden bg-gradient-to-b from-[#082412] via-[#0c3019] to-[#082412] py-20 text-[#fcfbf5] sm:py-28"
    >
      {/* Subtle sunlit emerald bamboo canopy texture matching Hero & Process */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
      >
        <Image
          src="/images/hero-bamboo-grove.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center saturate-150"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[760px] max-w-[95vw] -translate-x-1/2 rounded-full bg-[#8df542]/14 blur-3xl"
      />

      {/* Animated Botanical Framing */}
      <BambooStalkDecor
        tone="dark"
        side="left"
        className="absolute -bottom-10 -left-10 h-80 w-52 opacity-22"
      />
      <BambooStalkDecor
        tone="dark"
        side="right"
        className="absolute -top-6 -right-10 h-80 w-52 opacity-22"
      />
      <SaltCrystalCluster
        tone="dark"
        className="absolute right-8 top-24 hidden h-20 w-20 opacity-45 md:block"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-8">
        {/* Clean Minimalist Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl space-y-2.5">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#8df542]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#8df542]" />
              03 &bull; Collection
            </span>
            <h2
              id="products-heading"
              className="text-3xl font-semibold tracking-tight text-white sm:text-5xl"
            >
              Reserve Roasts
            </h2>
            <p className="text-sm leading-relaxed text-[#e4f3dc]/90 sm:text-base">
              Three pinnacle firings highlighted here—crowned by our rarest
              12X Sovereign Roast. Visit the shop for 3X and texture options.
            </p>
          </div>

          <Link
            href="/shop"
            className="apple-liquid-glass inline-flex w-fit shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide text-[#fcfbf5] transition-transform hover:scale-[1.03] hover:bg-white/20"
          >
            View All in Shop
            <ArrowRight className="h-3.5 w-3.5 text-[#8df542]" />
          </Link>
        </div>

        {/* Interactive Manufacturing Kiln Cross-Section Simulator */}
        <RoastJourneyInteractive />

        {/* Minimalist Royal Hierarchy Triptych:
            Desktop: [6X Left] — [12X Elevated Center] — [9X Right]
            Tablet/Mobile: [12X First] -> [6X] + [9X] */}
        <div className="grid grid-cols-1 items-center gap-7 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {roast6x && (
            <div className="order-2 lg:order-1 lg:col-span-4">
              <MinimalistProductCard product={roast6x} />
            </div>
          )}

          {roast12x && (
            <div className="order-1 sm:col-span-2 lg:order-2 lg:col-span-4 lg:-my-3">
              <MinimalistProductCard product={roast12x} featured />
            </div>
          )}

          {roast9x && (
            <div className="order-3 lg:order-3 lg:col-span-4">
              <MinimalistProductCard product={roast9x} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
