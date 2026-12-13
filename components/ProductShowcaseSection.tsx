import Link from "next/link";
import { ArrowRight, Crown, Flame } from "lucide-react";
import { BAMBOO_SALT_PRODUCTS } from "@/lib/products";
import { BambooNodeDivider, SaltCrystalCluster } from "./BambooSaltMotifs";
import ProductCard from "./ProductCard";

export default function ProductShowcaseSection() {
  const roast6x = BAMBOO_SALT_PRODUCTS.find((p) => p.roastLevel === 6);
  const roast9x = BAMBOO_SALT_PRODUCTS.find((p) => p.roastLevel === 9);
  const roast12x = BAMBOO_SALT_PRODUCTS.find((p) => p.roastLevel === 12);

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="relative scroll-mt-20 overflow-hidden border-t border-[#14230d]/10 bg-[#faf8ef] py-20 text-[#14230d] sm:py-28"
    >
      <SaltCrystalCluster
        tone="light"
        className="pointer-events-none absolute right-8 top-10 hidden h-24 w-24 opacity-40 lg:block"
      />
      <SaltCrystalCluster
        tone="light"
        className="pointer-events-none absolute bottom-16 left-6 hidden h-20 w-20 opacity-30 lg:block"
      />

      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8">
        <BambooNodeDivider className="mb-12" />

        {/* Editorial Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#4c881c]">
              <span>03</span>
              <span className="h-1 w-1 rounded-full bg-[#4c881c]" />
              <span>Royal Roast Hierarchy</span>
            </div>
            <h2
              id="products-heading"
              className="text-3xl font-medium tracking-tight text-[#14230d] sm:text-5xl"
            >
              From Hearth Flame to Sovereign Crystal
            </h2>
            <p className="text-sm leading-relaxed text-[#4c5d41] sm:text-base">
              Each cycle deepens pinewood mineral fusion—culminating in our
              pinnacle <strong>12X Sovereign Reserve</strong> at the center of the
              Bamu house. Choose <strong>Powder</strong> or{" "}
              <strong>Granules</strong> inside any tier.
            </p>
          </div>

          <Link
            href="/shop"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-[#14230d]/15 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#14230d] transition-colors hover:border-[#4c881c] hover:bg-[#f2efe1]"
          >
            View 3X &amp; Full Collection in Shop
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Heritage Escalation Strip */}
        <div className="mb-12 grid grid-cols-3 gap-2 rounded-2xl border border-[#d8b36a]/25 bg-white/80 p-3 text-center shadow-xs sm:p-4">
          <div className="rounded-xl px-2 py-2">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-[#4c6930]">
              Tier II &bull; 1,000°C
            </p>
            <p className="mt-0.5 text-xs font-semibold text-[#14230d] sm:text-sm">
              6X Hearth Reserve
            </p>
          </div>
          <div className="rounded-xl border border-[#d8b36a]/45 bg-[#09160d] px-2 py-2 text-[#f7f3da] shadow-sm">
            <p className="inline-flex items-center justify-center gap-1 text-[10px] font-semibold uppercase tracking-widest text-[#e8cd8b]">
              <Crown className="h-3 w-3" />
              Tier IV &bull; 1,500°C+
            </p>
            <p className="mt-0.5 text-xs font-semibold sm:text-sm">
              12X Sovereign Centerpiece
            </p>
          </div>
          <div className="rounded-xl px-2 py-2">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-[#6c479e]">
              Tier III &bull; 1,350°C+
            </p>
            <p className="mt-0.5 text-xs font-semibold text-[#14230d] sm:text-sm">
              9X Master Purple
            </p>
          </div>
        </div>

        {/* Royal Hierarchy Triptych:
            Desktop: [6X Left] — [12X Elevated Royal Center] — [9X Right]
            Tablet/Mobile: [12X Featured First] -> [6X] + [9X] */}
        <div className="relative grid grid-cols-1 items-center gap-7 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Left Flank: 6X Hearth Reserve */}
          {roast6x && (
            <div className="order-2 lg:order-1 lg:col-span-4">
              <ProductCard
                product={roast6x}
                tierVariant="standard"
                tierLabel="Tier II • Hearth Reserve"
              />
            </div>
          )}

          {/* Center Pedestal: 12X Sovereign Reserve (Royal Heritage Frame) */}
          {roast12x && (
            <div className="relative order-1 sm:col-span-2 lg:order-2 lg:col-span-4 lg:-my-3">
              {/* Warm Royal Gold Aura behind 12X Pedestal */}
              <div
                aria-hidden="true"
                className="animate-ember-pulse pointer-events-none absolute -inset-4 -z-10 rounded-[2.2rem] bg-gradient-to-b from-[#d8b36a]/30 via-[#cbe970]/15 to-[#7d56af]/20 blur-2xl"
              />
              {/* Outer Heritage Seal Frame */}
              <div className="rounded-[2rem] border border-[#d8b36a]/45 bg-gradient-to-b from-[#e8cd8b]/20 via-transparent to-[#d8b36a]/15 p-2 shadow-[0_24px_70px_rgba(9,22,13,0.16)] sm:p-2.5">
                <ProductCard
                  product={roast12x}
                  tierVariant="royal"
                  tierLabel="Sovereign Tier IV"
                />
              </div>
            </div>
          )}

          {/* Right Flank: 9X Master Purple Fusion */}
          {roast9x && (
            <div className="order-3 lg:order-3 lg:col-span-4">
              <ProductCard
                product={roast9x}
                tierVariant="master"
                tierLabel="Tier III • Master Purple"
              />
            </div>
          )}
        </div>

        {/* Note about 3X Everyday Culinary Roast in Shop */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#14230d]/10 bg-white/80 px-6 py-4 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-3 text-xs text-[#4c5d41] sm:text-sm">
            <Flame className="h-4 w-4 shrink-0 text-[#4c881c]" />
            <span>
              Looking for our bright everyday{" "}
              <strong className="text-[#14230d]">3X Roasted Bamboo Salt</strong>{" "}
              ($24)? It is available exclusively inside the Bamu Shop alongside
              bulk tasting kits.
            </span>
          </div>
          <Link
            href="/products/3x-roasted-bamboo-salt"
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#2d5318] hover:underline"
          >
            Shop 3X Everyday
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
