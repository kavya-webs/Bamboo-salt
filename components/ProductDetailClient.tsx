"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Check,
  Droplets,
  Flame,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import {
  BAMBOO_SALT_PRODUCTS,
  type BambooSaltProduct,
  FORM_OPTIONS,
  type PackSize,
  type SaltForm,
  SIZE_OPTIONS,
} from "@/lib/products";
import { useCart } from "./CartProvider";
import ProductCard from "./ProductCard";

interface ProductDetailClientProps {
  product: BambooSaltProduct;
}

export default function ProductDetailClient({
  product,
}: ProductDetailClientProps) {
  const searchParams = useSearchParams();
  const initialFormParam = searchParams.get("form");
  const initialForm: SaltForm =
    initialFormParam === "granules" ? "granules" : "powder";

  const { addItem } = useCart();
  const [selectedForm, setSelectedForm] = useState<SaltForm>(initialForm);
  const [selectedSize, setSelectedSize] = useState<PackSize>("150g");
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const formInfo = product.forms[selectedForm];
  const unitPrice = product.prices[selectedSize];
  const otherRoasts = BAMBOO_SALT_PRODUCTS.filter(
    (item) => item.id !== product.id
  );

  const handleAddToBag = () => {
    addItem(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        roastLevel: product.roastLevel,
        form: selectedForm,
        size: selectedSize,
        unitPrice,
        image: product.image,
      },
      quantity
    );
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1500);
  };

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-8 sm:py-14">
      <Link
        href="/shop"
        className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#52805a] transition-colors hover:text-[#304e42]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to All Bamboo Salts
      </Link>

      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left: Studio Product Image + Kiln Specs */}
        <div className="space-y-5 lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#304e42]/15 bg-[#304e42] shadow-md">
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute left-5 top-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#304e42]/90 px-3.5 py-1.5 text-xs font-semibold text-[#f4f3ee] backdrop-blur-xs">
                <Flame className="h-3.5 w-3.5 text-[#a1b18c]" />
                {product.badge}
              </span>
            </div>
          </div>

          {/* Kiln & Mineral Telemetry */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border border-[#304e42]/12 bg-white p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#52805a]">
                Kiln Heat
              </p>
              <p className="mt-1 text-base font-semibold text-[#304e42]">
                {product.peakTemp}
              </p>
            </div>
            <div className="rounded-2xl border border-[#304e42]/12 bg-white p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#52805a]">
                Alkaline pH
              </p>
              <p className="mt-1 text-base font-semibold text-[#304e42]">
                {product.alkalinePh}
              </p>
            </div>
            <div className="rounded-2xl border border-[#304e42]/12 bg-white p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#52805a]">
                Firing Time
              </p>
              <p className="mt-1 text-base font-semibold text-[#304e42]">
                {product.firingDays}
              </p>
            </div>
            <div className="rounded-2xl border border-[#304e42]/12 bg-white p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#52805a]">
                Mineral Tone
              </p>
              <div className="mt-1 flex items-center gap-1.5">
                <span
                  className="inline-block h-3.5 w-3.5 shrink-0 rounded-full border border-[#304e42]/20"
                  style={{ backgroundColor: product.mineralHex }}
                />
                <span className="truncate text-xs font-semibold text-[#304e42]">
                  {product.mineralTone}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Configurator & Details */}
        <div className="space-y-6 lg:col-span-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#52805a]">
              {product.subtitle}
            </p>
            <div className="mt-2 flex flex-wrap items-baseline justify-between gap-4">
              <h1 className="text-3xl font-semibold tracking-tight text-[#304e42] sm:text-4xl">
                {product.name}
              </h1>
              <span className="text-3xl font-semibold text-[#304e42] tabular-nums">
                ${unitPrice}
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#355a42] sm:text-base">
              {product.longDescription}
            </p>
          </div>

          {/* Form Selection (Powder vs Granules) */}
          <div className="rounded-3xl border border-[#304e42]/12 bg-white p-5 shadow-xs">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#304e42]">
                1. Choose Form
              </span>
              <span className="text-xs font-medium text-[#52805a]">
                {formInfo.texture}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {FORM_OPTIONS.map((opt) => {
                const active = selectedForm === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedForm(opt.id)}
                    aria-pressed={active}
                    className={`cursor-pointer rounded-2xl border px-4 py-3 text-left transition-all ${
                      active
                        ? "border-[#304e42] bg-[#304e42] text-[#f4f3ee] shadow-sm"
                        : "border-[#304e42]/18 bg-[#f4f3ee] text-[#304e42] hover:border-[#52805a]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold">{opt.label}</span>
                      {active && <Check className="h-4 w-4 text-[#a1b18c]" />}
                    </div>
                    <p
                      className={`mt-1 text-xs ${
                        active ? "text-[#dad7ce]" : "text-[#355a42]"
                      }`}
                    >
                      {opt.id === "powder"
                        ? "Fine micro-milled"
                        : "Hand-crushed crystals"}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-2xl bg-[#dad7ce]/50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#304e42]">
                Best Uses for {formInfo.label} Form
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-[#355a42]">
                {formInfo.bestFor.map((use) => (
                  <li key={use} className="flex items-start gap-2">
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#52805a]" />
                    <span>{use}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Size + Quantity + Add to Bag */}
          <div className="space-y-4 rounded-3xl border border-[#304e42]/12 bg-white p-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#304e42]">
                  2. Jar Weight
                </span>
                <div className="mt-2 flex items-center gap-2">
                  {SIZE_OPTIONS.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        aria-pressed={active}
                        className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                          active
                            ? "bg-[#dad7ce] text-[#304e42] ring-1 ring-[#52805a]"
                            : "border border-[#304e42]/20 text-[#355a42] hover:border-[#52805a]"
                        }`}
                      >
                        {size} — ${product.prices[size]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#304e42]">
                  Quantity
                </span>
                <div className="mt-2 inline-flex items-center rounded-full border border-[#304e42]/20 bg-[#f4f3ee]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="cursor-pointer p-2 text-[#304e42] hover:text-[#52805a]"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-8 text-center text-sm font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="cursor-pointer p-2 text-[#304e42] hover:text-[#52805a]"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAddToBag}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#304e42] px-6 py-4 text-sm font-semibold text-[#f4f3ee] shadow-md transition-all hover:bg-[#355a42]"
            >
              {justAdded ? (
                <>
                  <Check className="h-4 w-4 text-[#a1b18c]" />
                  Added {quantity} × {formInfo.label} ({selectedSize}) to Bag
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4 text-[#a1b18c]" />
                  Add {formInfo.label} ({selectedSize}) to Bag — $
                  {unitPrice * quantity}
                </>
              )}
            </button>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-[#355a42]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#52805a]" />
                100% Pure Sun-Dried Sea Salt & Wild Bamboo
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Droplets className="h-4 w-4 text-[#52805a]" />
                Free shipping over $75
              </span>
            </div>
          </div>

          {/* Tasting & Purity Highlights */}
          <div className="rounded-3xl border border-[#304e42]/12 bg-[#dad7ce]/45 p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#304e42]">
              Flavor Profile
            </p>
            <p className="mt-1 text-sm font-medium text-[#304e42]">
              {product.flavorProfile}
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[#355a42]">
              {product.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#52805a]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Cross-sell Other Roasts */}
      <section className="mt-20 border-t border-[#304e42]/12 pt-14">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#52805a]">
              Explore Other Roasts
            </span>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#304e42]">
              Pair with Deeper or Lighter Firings
            </h2>
          </div>
        </div>
        <div className="grid gap-7 md:grid-cols-2">
          {otherRoasts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </main>
  );
}
