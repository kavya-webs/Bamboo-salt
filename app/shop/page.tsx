import type { Metadata } from "next";
import ShopClient from "@/components/ShopClient";
import SiteFooter from "@/components/SiteFooter";
import SiteNavbar from "@/components/SiteNavbar";

export const metadata: Metadata = {
  title: "Shop Bamboo Salt — Bamu",
  description:
    "Shop 3X, 6X, and 9X Roasted Bamboo Salt in Powder or Granules form.",
};

export default function ShopPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#faf8f0] text-[#14230d]">
      <SiteNavbar />

      <section className="border-b border-[#cbe970]/15 bg-[#0c1907] py-14 text-[#f7f3da]">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#cbe970]">
            Bamu Apothecary
          </span>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Roasted Bamboo Salt Collection
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#cdd4be] sm:text-base">
            Three signature roast levels—3X, 6X, and Master 9X Purple—each
            available in silky <strong>Powder</strong> or crisp{" "}
            <strong>Granules</strong> inside every listing.
          </p>
        </div>
      </section>

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-14 sm:px-8">
        <ShopClient />
      </main>

      <SiteFooter />
    </div>
  );
}
