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
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#304e42]/15 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#52805a] hover:shadow-xl">
      {/* Studio Image */}
      <Link
        href={`/products/${product.slug}?form=${selectedForm}`}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#304e42]"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1e332a]/60 via-transparent to-transparent" />

        <div className="absolute left-3 top-3 flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#304e42]/90 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-[#f4f3ee] backdrop-blur-xs">
            <Flame className="h-3 w-3 text-[#a1b18c]" />
            {product.badge}
          </span>
        </div>

        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] text-[#dad7ce]">
          <span className="rounded-full bg-[#304e42]/80 px-2 py-0.5 backdrop-blur-xs">
            {product.peakTemp} Kiln
          </span>
          <span className="rounded-full bg-[#304e42]/80 px-2 py-0.5 backdrop-blur-xs">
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
                className="text-lg font-semibold leading-snug tracking-tight text-[#304e42] transition-colors hover:text-[#52805a]"
              >
                {product.name}
              </Link>
              <p className="mt-0.5 text-[11px] font-medium text-[#52805a]">
                {product.subtitle}
              </p>
            </div>
            <span className="text-xl font-semibold tracking-tight text-[#304e42] tabular-nums">
              ${price}
            </span>
          </div>

          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#355a42]">
            {product.shortDescription}
          </p>

          {/* In-listing Form Option (Powder vs Granules) */}
          <div className="mt-3.5 space-y-1.5">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold uppercase tracking-wider text-[#304e42]">
                Form
              </span>
              <span className="text-[#52805a]">{formDetails.texture}</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#dad7ce]/60 p-1">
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
                        ? "bg-[#304e42] text-[#f4f3ee] shadow-xs"
                        : "text-[#355a42] hover:text-[#304e42]"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Weight Option */}
          <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#304e42]/12 pt-3">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#304e42]">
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
                        ? "bg-[#dad7ce] text-[#304e42] ring-1 ring-[#52805a]"
                        : "border border-[#304e42]/20 text-[#355a42] hover:border-[#52805a]"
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
            className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#304e42] px-3.5 py-2.5 text-xs font-semibold text-[#f4f3ee] transition-all hover:bg-[#355a42] active:scale-[0.99]"
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#a1b18c]" />
                Added ({formDetails.label})
              </>
            ) : (
              <>
                <ShoppingBag className="h-3.5 w-3.5 text-[#a1b18c]" />
                Add {formDetails.label} — ${price}
              </>
            )}
          </button>

          <Link
            href={`/products/${product.slug}?form=${selectedForm}`}
            aria-label={`View ${product.name} details`}
            className="inline-flex items-center justify-center rounded-full border border-[#304e42]/20 p-2.5 text-[#304e42] transition-colors hover:border-[#52805a] hover:bg-[#dad7ce]/50"
          >
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
