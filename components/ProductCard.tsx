"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Crown,
  Flame,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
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
  tierVariant?: "standard" | "master" | "royal";
  tierLabel?: string;
}

export default function ProductCard({
  product,
  defaultForm = "powder",
  tierVariant = "standard",
  tierLabel,
}: ProductCardProps) {
  const { addItem } = useCart();
  const [selectedForm, setSelectedForm] = useState<SaltForm>(defaultForm);
  const [selectedSize, setSelectedSize] = useState<PackSize>("150g");
  const [justAdded, setJustAdded] = useState(false);

  const formDetails = product.forms[selectedForm];
  const price = product.prices[selectedSize];

  const isRoyal = tierVariant === "royal";
  const isMaster = tierVariant === "master";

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
    <article
      className={`group relative flex flex-col overflow-hidden transition-all duration-300 ${
        isRoyal
          ? "rounded-3xl border-2 border-[#d8b36a]/75 bg-[#09160d] text-[#f7f3da] shadow-[0_28px_72px_rgba(9,22,13,0.34)] hover:-translate-y-1.5 hover:border-[#e8cd8b]"
          : isMaster
            ? "rounded-2xl border border-[#7d56af]/30 bg-white text-[#14230d] shadow-sm hover:-translate-y-1 hover:border-[#7d56af]/70 hover:shadow-xl"
            : "rounded-2xl border border-[#14230d]/12 bg-white text-[#14230d] shadow-sm hover:-translate-y-1 hover:border-[#4c881c]/45 hover:shadow-xl"
      }`}
    >
      {/* Royal Heritage Ribbon Header for 12X Flagship */}
      {isRoyal && (
        <div className="relative flex items-center justify-between gap-2 border-b border-[#d8b36a]/30 bg-gradient-to-r from-[#132917] via-[#1b3620] to-[#132917] px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#e8cd8b] sm:px-5 sm:text-[11px]">
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <Crown className="h-3.5 w-3.5 shrink-0 text-[#e8cd8b]" />
            {tierLabel ?? "Royal Sovereign Reserve"}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[10px] text-[#cbe970]">
            <Sparkles className="h-3 w-3 shrink-0" />
            {product.firingDays}
          </span>
        </div>
      )}

      {/* Studio Image */}
      <Link
        href={`/products/${product.slug}?form=${selectedForm}`}
        className={`relative w-full overflow-hidden bg-[#0c1907] ${
          isRoyal ? "aspect-[4/3]" : "aspect-[16/10]"
        }`}
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          priority={isRoyal}
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div
          className={`pointer-events-none absolute inset-0 bg-gradient-to-t ${
            isRoyal
              ? "from-[#09160d]/80 via-transparent to-transparent"
              : "from-[#0c1907]/55 via-transparent to-transparent"
          }`}
        />

        {/* Corner filigree frame inside royal centerpiece */}
        {isRoyal && (
          <>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 border-l-2 border-t-2 border-[#e8cd8b]/65"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-2.5 top-2.5 h-4 w-4 border-r-2 border-t-2 border-[#e8cd8b]/65"
            />
          </>
        )}

        <div className="absolute left-3 top-3 flex items-center gap-1.5">
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide backdrop-blur-xs ${
              isRoyal
                ? "border border-[#d8b36a]/55 bg-[#09160d]/90 text-[#e8cd8b]"
                : isMaster
                  ? "border border-[#c3a3e8]/35 bg-[#1b1228]/85 text-[#f2e8ff]"
                  : "bg-[#0c1907]/85 text-[#f6efcb]"
            }`}
          >
            <Flame
              className={`h-3 w-3 ${
                isRoyal
                  ? "text-[#e8cd8b]"
                  : isMaster
                    ? "text-[#c3a3e8]"
                    : "text-[#cbe970]"
              }`}
            />
            {product.badge}
          </span>
        </div>

        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] text-[#f6efcb]/95">
          <span
            className={`rounded-full px-2.5 py-0.5 backdrop-blur-xs ${
              isRoyal
                ? "border border-[#d8b36a]/30 bg-[#09160d]/85 text-[#e8cd8b]"
                : "bg-[#0c1907]/75"
            }`}
          >
            {product.peakTemp} Kiln
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 backdrop-blur-xs ${
              isRoyal
                ? "border border-[#d8b36a]/30 bg-[#09160d]/85 text-[#cbe970]"
                : "bg-[#0c1907]/75"
            }`}
          >
            {product.alkalinePh}
          </span>
        </div>
      </Link>

      {/* Content */}
      <div
        className={`flex flex-1 flex-col justify-between ${
          isRoyal ? "p-5 sm:p-6" : "p-4"
        }`}
      >
        <div>
          {!isRoyal && tierLabel && (
            <span
              className={`mb-2 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                isMaster
                  ? "bg-[#f2ebfb] text-[#5e398f]"
                  : "bg-[#eef3e2] text-[#3b6e12]"
              }`}
            >
              {tierLabel}
            </span>
          )}

          <div className="flex items-start justify-between gap-2.5">
            <div>
              <Link
                href={`/products/${product.slug}?form=${selectedForm}`}
                className={`font-semibold leading-snug tracking-tight transition-colors ${
                  isRoyal
                    ? "text-xl text-[#f7f3da] hover:text-[#e8cd8b]"
                    : "text-lg text-[#14230d] hover:text-[#3b6e12]"
                }`}
              >
                {product.name}
              </Link>
              <p
                className={`mt-0.5 text-[11px] font-medium ${
                  isRoyal
                    ? "text-[#cbe970]"
                    : isMaster
                      ? "text-[#6c479e]"
                      : "text-[#4c6930]"
                }`}
              >
                {product.subtitle}
              </p>
            </div>
            <span
              className={`font-semibold tracking-tight tabular-nums ${
                isRoyal ? "text-2xl text-[#e8cd8b]" : "text-xl text-[#14230d]"
              }`}
            >
              ${price}
            </span>
          </div>

          <p
            className={`mt-2 line-clamp-2 text-xs leading-relaxed ${
              isRoyal ? "text-[#cdd6c0]" : "text-[#4c5d41]"
            }`}
          >
            {product.shortDescription}
          </p>

          {/* In-listing Form Option (Powder vs Granules) */}
          <div className="mt-3.5 space-y-1.5">
            <div className="flex items-center justify-between text-[11px]">
              <span
                className={`font-semibold uppercase tracking-wider ${
                  isRoyal ? "text-[#e8cd8b]" : "text-[#2e4819]"
                }`}
              >
                Form
              </span>
              <span className={isRoyal ? "text-[#b9c6a3]" : "text-[#566b46]"}>
                {formDetails.texture}
              </span>
            </div>
            <div
              className={`grid grid-cols-2 gap-1.5 rounded-xl p-1 ${
                isRoyal ? "bg-[#142916]" : "bg-[#f3f1e6]"
              }`}
            >
              {FORM_OPTIONS.map((option) => {
                const active = selectedForm === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelectedForm(option.id)}
                    aria-pressed={active}
                    className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all ${
                      isRoyal
                        ? active
                          ? "bg-[#e8cd8b] text-[#09160d] shadow-xs"
                          : "text-[#cdd6c0] hover:text-white"
                        : active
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
          <div
            className={`mt-3 flex items-center justify-between gap-2 border-t pt-3 ${
              isRoyal ? "border-[#d8b36a]/20" : "border-[#14230d]/10"
            }`}
          >
            <span
              className={`text-[11px] font-semibold uppercase tracking-wider ${
                isRoyal ? "text-[#e8cd8b]" : "text-[#2e4819]"
              }`}
            >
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
                      isRoyal
                        ? active
                          ? "bg-[#cbe970] text-[#09160d]"
                          : "border border-[#d8b36a]/30 text-[#cdd6c0] hover:border-[#e8cd8b]"
                        : active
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
        <div className="mt-4 flex items-center gap-2">
          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition-all active:scale-[0.99] ${
              isRoyal
                ? "bg-[#e8cd8b] py-3 text-[#09160d] shadow-lg hover:bg-[#cbe970]"
                : "bg-[#0c1907] py-2.5 text-[#f6efcb] hover:bg-[#1e3a12]"
            }`}
          >
            {justAdded ? (
              <>
                <Check
                  className={`h-3.5 w-3.5 ${
                    isRoyal ? "text-[#09160d]" : "text-[#cbe970]"
                  }`}
                />
                Added ({formDetails.label})
              </>
            ) : (
              <>
                <ShoppingBag
                  className={`h-3.5 w-3.5 ${
                    isRoyal ? "text-[#09160d]" : "text-[#cbe970]"
                  }`}
                />
                Add {formDetails.label} — ${price}
              </>
            )}
          </button>

          <Link
            href={`/products/${product.slug}?form=${selectedForm}`}
            aria-label={`View ${product.name} details`}
            className={`inline-flex items-center justify-center rounded-full border p-2.5 transition-colors ${
              isRoyal
                ? "border-[#d8b36a]/40 text-[#e8cd8b] hover:bg-[#19331d]"
                : "border-[#14230d]/20 text-[#14230d] hover:border-[#4c881c] hover:bg-[#f3f1e6]"
            }`}
          >
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
