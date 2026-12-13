"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Flame, ShoppingBag } from "lucide-react";
import {
  type BambooSaltProduct,
  FORM_OPTIONS,
  type PackSize,
  type SaltForm,
  SIZE_OPTIONS,
} from "@/lib/products";
import { useCart } from "./CartProvider";

interface ProductCardProps {
  product: BambooSaltProduct;
  defaultForm?: SaltForm;
}

export default function ProductCard({
  product,
  defaultForm = "powder",
}: ProductCardProps) {
  const { addItem } = useCart();
  const [selectedForm, setSelectedForm] = useState<SaltForm>(defaultForm);
  const [selectedSize, setSelectedSize] = useState<PackSize>("150g");
  const [justAdded, setJustAdded] = useState(false);

  const formDetails = product.forms[selectedForm];
  const price = product.prices[selectedSize];

  const handleAdd = () => {
    addItem(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        roastLevel: product.roastLevel,
        form: selectedForm,
        size: selectedSize,
        unitPrice: price,
        image: product.image,
      },
      1
    );
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#14230d]/12 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#4c881c]/40 hover:shadow-xl">
      {/* Studio Image */}
      <Link
        href={`/products/${product.slug}?form=${selectedForm}`}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#0c1907]"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c1907]/55 via-transparent to-transparent" />

        <div className="absolute left-3 top-3 flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#0c1907]/85 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-[#f6efcb] backdrop-blur-xs">
            <Flame className="h-3 w-3 text-[#cbe970]" />
            {product.badge}
          </span>
        </div>

        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] text-[#f6efcb]/90">
          <span className="rounded-full bg-[#0c1907]/75 px-2 py-0.5 backdrop-blur-xs">
            {product.peakTemp} Kiln
          </span>
          <span className="rounded-full bg-[#0c1907]/75 px-2 py-0.5 backdrop-blur-xs">
            {product.alkalinePh}
          </span>
        </div>
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-start justify-between gap-2.5">
            <div>
              <Link
                href={`/products/${product.slug}?form=${selectedForm}`}
                className="text-lg font-semibold leading-snug tracking-tight text-[#14230d] transition-colors hover:text-[#3b6e12]"
              >
                {product.name}
              </Link>
              <p className="mt-0.5 text-[11px] font-medium text-[#4c6930]">
                {product.subtitle}
              </p>
            </div>
            <span className="text-xl font-semibold tracking-tight text-[#14230d] tabular-nums">
              ${price}
            </span>
          </div>

          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#4c5d41]">
            {product.shortDescription}
          </p>

          {/* In-listing Form Option (Powder vs Granules) */}
          <div className="mt-3.5 space-y-1.5">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold uppercase tracking-wider text-[#2e4819]">
                Form
              </span>
              <span className="text-[#566b46]">{formDetails.texture}</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#f3f1e6] p-1">
              {FORM_OPTIONS.map((option) => {
                const active = selectedForm === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelectedForm(option.id)}
                    aria-pressed={active}
                    className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all ${
                      active
                        ? "bg-[#0c1907] text-[#f6efcb] shadow-xs"
                        : "text-[#3f5332] hover:text-[#0c1907]"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Weight Option */}
          <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#14230d]/10 pt-3">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#2e4819]">
              Weight
            </span>
            <div className="flex items-center gap-1.5">
              {SIZE_OPTIONS.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    aria-pressed={active}
                    className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors ${
                      active
                        ? "bg-[#e3efc9] text-[#1c3809] ring-1 ring-[#4c881c]"
                        : "border border-[#14230d]/15 text-[#4c5d41] hover:border-[#4c881c]/50"
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-3.5 flex items-center gap-2">
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#0c1907] px-3.5 py-2.5 text-xs font-semibold text-[#f6efcb] transition-all hover:bg-[#1e3a12] active:scale-[0.99]"
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#cbe970]" />
                Added ({formDetails.label})
              </>
            ) : (
              <>
                <ShoppingBag className="h-3.5 w-3.5 text-[#cbe970]" />
                Add {formDetails.label} — ${price}
              </>
            )}
          </button>

          <Link
            href={`/products/${product.slug}?form=${selectedForm}`}
            aria-label={`View ${product.name} details`}
            className="inline-flex items-center justify-center rounded-full border border-[#14230d]/20 p-2.5 text-[#14230d] transition-colors hover:border-[#4c881c] hover:bg-[#f3f1e6]"
          >
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
