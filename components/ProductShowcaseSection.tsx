import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BAMBOO_SALT_PRODUCTS } from "@/lib/products";
import MinimalistProductCard from "./MinimalistProductCard";

export default function ProductShowcaseSection() {
  const roast6x = BAMBOO_SALT_PRODUCTS.find((p) => p.roastLevel === 6);
  const roast9x = BAMBOO_SALT_PRODUCTS.find((p) => p.roastLevel === 9);
  const roast12x = BAMBOO_SALT_PRODUCTS.find((p) => p.roastLevel === 12);

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="relative scroll-mt-20 overflow-hidden bg-[#fcfbf5] py-20 text-[#0a2e16] sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8">
        {/* Clean Minimalist Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl space-y-2.5">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#1b7a34]">
              03 &bull; Collection
            </span>
            <h2
              id="products-heading"
              className="text-3xl font-semibold tracking-tight text-[#0a2e16] sm:text-5xl"
            >
              Reserve Roasts
            </h2>
            <p className="text-sm leading-relaxed text-[#2f523a] sm:text-base">
              Three pinnacle firings highlighted here—crowned by our rarest
              12X Sovereign Roast. Visit the shop for 3X and texture options.
            </p>
          </div>

          <Link
            href="/shop"
            className="apple-liquid-glass-light inline-flex w-fit shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide text-[#0a2e16] transition-transform hover:scale-[1.02]"
          >
            View All in Shop
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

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
