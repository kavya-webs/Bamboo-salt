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

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-[28px] transition-all duration-300 ${
        featured
          ? "bg-[#09160d] text-[#f7f3da] ring-1 ring-[#d8b36a]/55 shadow-[0_28px_68px_rgba(9,22,13,0.28)] hover:-translate-y-1.5"
          : "apple-liquid-glass-light text-[#14230d] hover:-translate-y-1 hover:shadow-xl"
      }`}
    >
      {/* Clean Uncluttered Product Photo */}
      <Link
        href={`/products/${product.slug}`}
        className={`relative w-full overflow-hidden bg-[#0c1907] ${
          featured ? "aspect-[4/3]" : "aspect-[16/10]"
        }`}
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          priority={featured}
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </Link>

      {/* Minimalist Details + Buy Now + Add to Cart Icon */}
      <div
        className={`flex flex-1 flex-col justify-between ${
          featured ? "p-6 sm:p-7" : "p-5 sm:p-6"
        }`}
      >
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <Link
              href={`/products/${product.slug}`}
              className={`font-semibold tracking-tight transition-colors ${
                featured
                  ? "text-xl text-[#f7f3da] hover:text-[#e8cd8b]"
                  : "text-lg text-[#14230d] hover:text-[#3b6e12]"
              }`}
            >
              {product.name}
            </Link>
            <span
              className={`shrink-0 font-semibold tracking-tight tabular-nums ${
                featured ? "text-2xl text-[#e8cd8b]" : "text-xl text-[#14230d]"
              }`}
            >
              ${price}
            </span>
          </div>

          <p
            className={`mt-2.5 line-clamp-2 text-sm leading-relaxed ${
              featured ? "text-[#cdd6c0]" : "text-[#4c5d41]"
            }`}
          >
            {product.shortDescription}
          </p>
        </div>

        {/* Buy Now button + Add to Cart icon button */}
        <div className="mt-6 flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleBuyNow}
            className={`flex-1 cursor-pointer rounded-full px-5 py-3 text-xs font-semibold tracking-wide transition-all active:scale-[0.98] ${
              featured
                ? "bg-[#e8cd8b] text-[#09160d] hover:bg-white"
                : "bg-[#09160d] text-[#f7f3da] hover:bg-[#1a3720]"
            }`}
          >
            Buy Now
          </button>

          <button
            type="button"
            onClick={handleAddToCart}
            aria-label={`Add ${product.name} to cart`}
            title={added ? "Added to cart" : `Add ${product.name} to cart`}
            className={`inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-all active:scale-95 ${
              featured
                ? added
                  ? "border-[#cbe970] bg-[#cbe970] text-[#09160d]"
                  : "border-[#d8b36a]/45 bg-white/10 text-[#f7f3da] hover:bg-white/20"
                : added
                  ? "border-[#4c881c] bg-[#4c881c] text-white"
                  : "border-[#14230d]/20 bg-white/80 text-[#14230d] hover:border-[#4c881c] hover:bg-white"
            }`}
          >
            {added ? (
              <Check className="h-4 w-4" />
            ) : (
              <ShoppingBag className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
