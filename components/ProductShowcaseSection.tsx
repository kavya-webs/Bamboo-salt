import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BAMBOO_SALT_PRODUCTS } from "@/lib/products";
import { BambooNodeDivider, SaltCrystalCluster } from "./BambooSaltMotifs";
import ProductCard from "./ProductCard";

export default function ProductShowcaseSection() {
  return (
    <section
      id="products"
      className="relative scroll-mt-20 overflow-hidden border-t border-[#304e42]/12 bg-[#f4f3ee] py-20 text-[#304e42] sm:py-24"
    >
      <SaltCrystalCluster
        tone="light"
        className="pointer-events-none absolute right-8 top-10 hidden h-24 w-24 opacity-45 lg:block"
      />
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8">
        <BambooNodeDivider className="mb-12" />
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#52805a]">
              <span>03</span>
              <span className="h-1 w-1 rounded-full bg-[#52805a]" />
              <span>Collection</span>
            </div>
            <h2 className="text-3xl font-medium tracking-tight text-[#304e42] sm:text-5xl">
              Four Sacred Roasts, Two Pure Forms
            </h2>
            <p className="text-sm leading-relaxed text-[#355a42] sm:text-base">
              Select <strong>Powder</strong> for instant dispersion or{" "}
              <strong>Granules</strong> for crisp mineral crystals inside every
              listing across 3X, 6X, 9X, and 12X.
            </p>
          </div>

          <Link
            href="/shop"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[#304e42]/20 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#304e42] transition-colors hover:border-[#52805a] hover:bg-[#dad7ce]/50"
          >
            Compare All Roasts
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {BAMBOO_SALT_PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
