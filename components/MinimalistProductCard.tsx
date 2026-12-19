"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, ShoppingBag } from "lucide-react";
import type { BambooSaltProduct } from "@/lib/products";
import { useCart } from "./CartProvider";

interface MinimalistProductCardProps {
  product: BambooSaltProduct;
  featured?: boolean;
}

/**
 * Apple-inspired minimalist product card displaying only product photo,
 * name, price, concise description, Buy Now CTA, and Add to Cart icon button.
 */
export default function MinimalistProductCard({
  product,
  featured = false,
}: MinimalistProductCardProps) {
  const router = useRouter();
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const price = product.prices["150g"];

  const addDefaultItem = () => {
    addItem(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        roastLevel: product.roastLevel,
        form: "powder",
        size: "150g",
        unitPrice: price,
        image: product.image,
      },
      1
    );
  };

  const handleAddToCart = () => {
    addDefaultItem();
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  const handleBuyNow = () => {
    addDefaultItem();
    router.push("/checkout");
  };

  const tierEyebrow =
    product.roastLevel === 12
      ? "12X Sovereign Edition"
      : product.roastLevel === 9
        ? "9X Master Purple"
        : "6X Daily Mineral";

  return (
    <article
      className={`group relative flex flex-col justify-between overflow-hidden rounded-[32px] border transition-all duration-500 ${
        featured
          ? "border-[#ffd966]/55 bg-gradient-to-b from-[#143d22]/90 via-[#0b2a16]/95 to-[#06180c] text-[#fcfbf5] shadow-[0_32px_84px_rgba(0,0,0,0.52)] hover:-translate-y-1.5 hover:border-[#ffd966]"
          : "border-white/15 bg-gradient-to-b from-[#10381e]/72 via-[#092814]/88 to-[#06180c] text-[#fcfbf5] shadow-[0_22px_56px_rgba(0,0,0,0.36)] hover:-translate-y-1 hover:border-[#8df542]/45"
      }`}
    >
      {/* Top specular hairline sheen inspired by Apple Mac product tiles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
      />

      {/* Apple Mac Editorial Copy Stack (Centered Eyebrow, Headline, Description, Pricing) */}
      <div className="px-6 pt-7 text-center sm:px-8 sm:pt-8">
        <span
          className={`inline-block text-[10px] font-semibold uppercase tracking-[0.22em] ${
            featured ? "text-[#ffd966]" : "text-[#8df542]"
          }`}
        >
          {tierEyebrow}
        </span>

        <h3 className="mt-2">
          <Link
            href={`/products/${product.slug}`}
            className="text-2xl font-semibold tracking-tight text-white transition-colors hover:text-[#8df542] sm:text-[1.7rem]"
          >
            {product.name}
          </Link>
        </h3>

        <p className="mx-auto mt-2 line-clamp-2 max-w-xs text-xs leading-relaxed text-[#d9ecd2]/88 sm:text-sm">
          {product.shortDescription}
        </p>

        <p
          className={`mt-3 text-sm font-semibold tracking-wide tabular-nums ${
            featured ? "text-[#ffd966]" : "text-[#fcfbf5]"
          }`}
        >
          From ${price}
        </p>
      </div>

      {/* Framed Studio Stage Image */}
      <Link
        href={`/products/${product.slug}`}
        className="relative mx-5 mt-5 overflow-hidden rounded-[22px] border border-white/10 bg-[#04140a] shadow-inner sm:mx-6"
      >
        <div
          className={`relative w-full overflow-hidden ${
            featured ? "aspect-[4/3]" : "aspect-[16/10]"
          }`}
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority={featured}
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06180c]/35 via-transparent to-transparent" />
        </div>
      </Link>

      {/* Apple Mac Bottom Pill Action Bar: Primary Pill + Learn More + Bag Icon */}
      <div className="flex items-center justify-center gap-2.5 px-6 pb-7 pt-5 sm:px-8 sm:pb-8">
        <button
          type="button"
          onClick={handleBuyNow}
          className={`flex-1 cursor-pointer rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide transition-all active:scale-[0.98] ${
            featured
              ? "bg-[#ffd966] text-[#082412] hover:bg-[#ffe899]"
              : "bg-[#8df542] text-[#082412] hover:bg-[#b5ff73]"
          }`}
        >
          Buy Now
        </button>

        <Link
          href={`/products/${product.slug}`}
          className="rounded-full border border-white/20 bg-white/8 px-4 py-2.5 text-xs font-medium text-[#fcfbf5] transition-colors hover:border-white/40 hover:bg-white/15"
        >
          Details
        </Link>

        <button
          type="button"
          onClick={handleAddToCart}
          aria-label={`Add ${product.name} to cart`}
          title={added ? "Added to cart" : `Add ${product.name} to cart`}
          className={`inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-all active:scale-95 ${
            featured
              ? added
                ? "border-[#8df542] bg-[#8df542] text-[#082412]"
                : "border-[#ffd966]/45 bg-white/10 text-[#ffd966] hover:bg-white/20"
              : added
                ? "border-[#8df542] bg-[#8df542] text-[#082412]"
                : "border-[#8df542]/40 bg-white/10 text-[#8df542] hover:bg-white/20"
          }`}
        >
          {added ? (
            <Check className="h-4 w-4" />
          ) : (
            <ShoppingBag className="h-4 w-4" />
          )}
        </button>
      </div>
    </article>
  );
}
