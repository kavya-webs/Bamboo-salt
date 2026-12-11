"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Sparkles, Trash2, X } from "lucide-react";
import { useCart } from "./CartProvider";

const FREE_SHIPPING_THRESHOLD = 75;

export default function CartDrawer() {
  const {
    items,
    isOpen,
    subtotal,
    totalCount,
    closeCart,
    updateQuantity,
    removeItem,
  } = useCart();

  if (!isOpen) return null;

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={closeCart}
        className="fixed inset-0 bg-[#071004]/70 backdrop-blur-xs transition-opacity"
      />

      {/* Drawer Panel */}
      <aside
        aria-label="Shopping bag"
        className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#cbe970]/20 bg-[#faf8f0] text-[#14230d] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#14230d]/10 bg-[#0c1907] px-6 py-5 text-[#f7f3da]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#cbe970]" />
            <h2 className="text-base font-semibold tracking-tight">
              Your Bamu Bag ({totalCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close bag"
            className="cursor-pointer rounded-full border border-[#cbe970]/25 p-1.5 text-[#f7f3da] transition-colors hover:bg-[#cbe970]/15"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Free shipping progress */}
        <div className="border-b border-[#14230d]/10 bg-[#f1efe2] px-6 py-3.5">
          <div className="mb-2 flex items-center justify-between text-xs font-medium text-[#2c441c]">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[#5b8e1c]" />
              {remainingForFreeShipping === 0
                ? "Complimentary forest-safe shipping unlocked!"
                : `Add $${remainingForFreeShipping} more for free shipping`}
            </span>
            <span className="tabular-nums">${FREE_SHIPPING_THRESHOLD}</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#14230d]/10">
            <div
              className="h-full rounded-full bg-[#5b8e1c] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Cart items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#14230d]/8 text-[#3e641d]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <p className="text-base font-semibold">Your bag is empty</p>
                <p className="max-w-xs text-sm text-[#4c5d41]">
                  Choose your roast level (3X, 6X, or 9X) and select Powder or
                  Granules inside any listing.
                </p>
              </div>
              <Link
                href="/shop"
                onClick={closeCart}
                className="rounded-full bg-[#0c1907] px-5 py-2.5 text-sm font-medium text-[#f6efcb] transition-colors hover:bg-[#1f3b14]"
              >
                Explore Bamboo Salt
              </Link>
            </div>
          ) : (
            <ul className="flex flex-col gap-4">
              {items.map((item) => (
                <li
                  key={item.key}
                  className="flex gap-4 rounded-2xl border border-[#14230d]/10 bg-white p-3.5 shadow-xs"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#0c1907]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={closeCart}
                          className="text-sm font-semibold text-[#14230d] hover:underline"
                        >
                          {item.name}
                        </Link>
                        <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs">
                          <span className="rounded-full bg-[#e9f2d6] px-2 py-0.5 font-medium capitalize text-[#2c4e10]">
                            {item.form}
                          </span>
                          <span className="rounded-full border border-[#14230d]/15 px-2 py-0.5 text-[#4c5d41]">
                            {item.size}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="cursor-pointer p-1 text-[#4c5d41] transition-colors hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[#14230d]/15 bg-[#faf8f0]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, -1)}
                          aria-label="Decrease quantity"
                          className="cursor-pointer p-1.5 text-[#14230d] hover:text-[#5b8e1c]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-6 text-center text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, 1)}
                          aria-label="Increase quantity"
                          className="cursor-pointer p-1.5 text-[#14230d] hover:text-[#5b8e1c]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold tabular-nums">
                        ${item.unitPrice * item.quantity}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#14230d]/10 bg-white px-6 py-5">
            <div className="mb-1 flex items-center justify-between text-sm">
              <span className="text-[#4c5d41]">Subtotal</span>
              <span className="text-lg font-semibold tabular-nums">
                ${subtotal}
              </span>
            </div>
            <p className="mb-4 text-xs text-[#4c5d41]">
              Shipping & taxes calculated cleanly at checkout.
            </p>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="flex w-full items-center justify-center rounded-full bg-[#0c1907] px-5 py-3 text-sm font-semibold text-[#f6efcb] transition-colors hover:bg-[#1f3b14]"
            >
              Proceed to Checkout
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
