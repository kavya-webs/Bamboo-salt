import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BAMBOO_SALT_PRODUCTS } from "@/lib/products";
import { BambooNodeDivider, SaltCrystalCluster } from "./BambooSaltMotifs";
import ProductCard from "./ProductCard";

export default function ProductShowcaseSection() {
  return (
    <section
      id="products"
      className="relative scroll-mt-20 overflow-hidden border-t border-[#14230d]/10 bg-[#faf8ef] py-20 text-[#14230d] sm:py-24"
    >
      <SaltCrystalCluster
        tone="light"
        className="pointer-events-none absolute right-8 top-10 hidden h-24 w-24 opacity-40 lg:block"
      />
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8">
        <BambooNodeDivider className="mb-12" />
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#4c881c]">
              <span>03</span>
              <span className="h-1 w-1 rounded-full bg-[#4c881c]" />
              <span>Collection</span>
            </div>
            <h2 className="text-3xl font-medium tracking-tight text-[#14230d] sm:text-5xl">
              Four Sacred Roasts, Two Pure Forms
            </h2>
            <p className="text-sm leading-relaxed text-[#4c5d41] sm:text-base">
              Select <strong>Powder</strong> for instant dispersion or{" "}
              <strong>Granules</strong> for crisp mineral crystals inside every
              listing across 3X, 6X, 9X, and 12X.
            </p>
          </div>

          <Link
            href="/shop"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[#14230d]/15 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#14230d] transition-colors hover:border-[#4c881c] hover:bg-[#f2efe1]"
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
