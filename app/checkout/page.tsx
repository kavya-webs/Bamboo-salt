"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Lock, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/CartProvider";
import SiteFooter from "@/components/SiteFooter";
import SiteNavbar from "@/components/SiteNavbar";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [submittedOrderId, setSubmittedOrderId] = useState<string | null>(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");

  const shippingCost = subtotal >= 75 || subtotal === 0 ? 0 : 8;
  const total = subtotal + shippingCost;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const orderCode = `BAMU-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedOrderId(orderCode);
    clearCart();
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#faf8f0] text-[#14230d]">
      <SiteNavbar />

      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-12 sm:px-8 sm:py-16">
        {submittedOrderId ? (
          <div className="mx-auto max-w-xl rounded-3xl border border-[#4c881c]/25 bg-white p-8 text-center shadow-sm sm:p-10">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#e3efc9] text-[#284c0e]">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4c881c]">
              Order Confirmed
            </span>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#14230d]">
              Thank You{fullName ? `, ${fullName.split(" ")[0]}` : ""}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#4c5d41]">
              Your small-batch Bamu Bamboo Salt order{" "}
              <strong className="text-[#14230d]">{submittedOrderId}</strong> has
              been recorded for confirmation.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                href="/shop"
                className="rounded-full bg-[#0c1907] px-6 py-3 text-sm font-semibold text-[#f6efcb] transition-colors hover:bg-[#1c3811]"
              >
                Continue Shopping
              </Link>
              <Link
                href="/"
                className="rounded-full border border-[#14230d]/20 px-6 py-3 text-sm font-semibold text-[#14230d] transition-colors hover:bg-[#f2efe1]"
              >
                Return Home
              </Link>
            </div>
          </div>
        ) : items.length === 0 ? (
          <div className="mx-auto max-w-lg rounded-3xl border border-[#14230d]/10 bg-white p-10 text-center shadow-xs">
            <ShoppingBag className="mx-auto mb-4 h-8 w-8 text-[#4c881c]" />
            <h1 className="text-2xl font-semibold tracking-tight">
              Your Bamu Bag is Empty
            </h1>
            <p className="mt-2 text-sm text-[#4c5d41]">
              Select 3X, 6X, or 9X Roasted Bamboo Salt in Powder or Granules
              before checking out.
            </p>
            <Link
              href="/shop"
              className="mt-6 inline-flex rounded-full bg-[#0c1907] px-6 py-3 text-sm font-semibold text-[#f6efcb] transition-colors hover:bg-[#1e3a12]"
            >
              Browse Collection
            </Link>
          </div>
        ) : (
          <div>
            <Link
              href="/shop"
              className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#3b6e12] hover:text-[#0c1907]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Shop
            </Link>

            <h1 className="mb-8 text-3xl font-semibold tracking-tight">
              Checkout
            </h1>

            <div className="grid gap-8 lg:grid-cols-12">
              <form
                onSubmit={handleSubmit}
                className="space-y-5 rounded-3xl border border-[#14230d]/10 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7"
              >
                <h2 className="text-lg font-semibold">Shipping Information</h2>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block space-y-1.5 text-sm sm:col-span-2">
                    <span className="font-medium text-[#2e4819]">Full Name</span>
                    <input
                      required
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Alex Kim"
                      className="w-full rounded-xl border border-[#14230d]/15 bg-[#faf8f0] px-3.5 py-2.5 text-sm outline-none focus:border-[#4c881c]"
                    />
                  </label>

                  <label className="block space-y-1.5 text-sm sm:col-span-2">
                    <span className="font-medium text-[#2e4819]">
                      Email Address
                    </span>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@example.com"
                      className="w-full rounded-xl border border-[#14230d]/15 bg-[#faf8f0] px-3.5 py-2.5 text-sm outline-none focus:border-[#4c881c]"
                    />
                  </label>

                  <label className="block space-y-1.5 text-sm sm:col-span-2">
                    <span className="font-medium text-[#2e4819]">
                      Street Address
                    </span>
                    <input
                      required
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="412 Emerald Grove Ave"
                      className="w-full rounded-xl border border-[#14230d]/15 bg-[#faf8f0] px-3.5 py-2.5 text-sm outline-none focus:border-[#4c881c]"
                    />
                  </label>

                  <label className="block space-y-1.5 text-sm">
                    <span className="font-medium text-[#2e4819]">City</span>
                    <input
                      required
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Portland"
                      className="w-full rounded-xl border border-[#14230d]/15 bg-[#faf8f0] px-3.5 py-2.5 text-sm outline-none focus:border-[#4c881c]"
                    />
                  </label>

                  <label className="block space-y-1.5 text-sm">
                    <span className="font-medium text-[#2e4819]">
                      Postal Code
                    </span>
                    <input
                      required
                      type="text"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="97205"
                      className="w-full rounded-xl border border-[#14230d]/15 bg-[#faf8f0] px-3.5 py-2.5 text-sm outline-none focus:border-[#4c881c]"
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0c1907] px-6 py-4 text-sm font-semibold text-[#f6efcb] transition-colors hover:bg-[#1e3a12]"
                >
                  <Lock className="h-4 w-4 text-[#cbe970]" />
                  Complete Order — ${total}
                </button>
              </form>

              <aside className="h-fit rounded-3xl border border-[#14230d]/10 bg-white p-6 shadow-xs lg:col-span-5">
                <h2 className="mb-4 text-lg font-semibold">Order Summary</h2>
                <ul className="divide-y divide-[#14230d]/10">
                  {items.map((item) => (
                    <li key={item.key} className="flex items-center gap-3.5 py-3.5">
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-[#0c1907]">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold">{item.name}</p>
                        <p className="text-xs capitalize text-[#4c5d41]">
                          {item.form} • {item.size} × {item.quantity}
                        </p>
                      </div>
                      <span className="text-sm font-semibold tabular-nums">
                        ${item.unitPrice * item.quantity}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 space-y-2 border-t border-[#14230d]/10 pt-4 text-sm">
                  <div className="flex justify-between text-[#4c5d41]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">${subtotal}</span>
                  </div>
                  <div className="flex justify-between text-[#4c5d41]">
                    <span>Shipping</span>
                    <span className="tabular-nums">
                      {shippingCost === 0 ? "Free" : `$${shippingCost}`}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[#14230d]/10 pt-2.5 text-base font-semibold">
                    <span>Total</span>
                    <span className="tabular-nums">${total}</span>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
