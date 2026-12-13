"use client";

import { useState } from "react";
import { BAMBOO_SALT_PRODUCTS, type SaltForm } from "@/lib/products";
import ProductCard from "./ProductCard";

type RoastFilter = "all" | 3 | 6 | 9 | 12;

export default function ShopClient() {
  const [roastFilter, setRoastFilter] = useState<RoastFilter>("all");
  const [preferredForm, setPreferredForm] = useState<SaltForm>("powder");

  const filteredProducts =
    roastFilter === "all"
      ? BAMBOO_SALT_PRODUCTS
      : BAMBOO_SALT_PRODUCTS.filter((p) => p.roastLevel === roastFilter);

  return (
    <div className="space-y-14">
      {/* Controls bar */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#304e42]/12 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:px-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-[#355a42]">
            Roast Level:
          </span>
          {(
            [
              { id: "all", label: "All 4 Roasts" },
              { id: 3, label: "3X Roasted" },
              { id: 6, label: "6X Roasted" },
              { id: 9, label: "9X Purple" },
              { id: 12, label: "12X Sovereign" },
            ] as const
          ).map((tab) => {
            const active = roastFilter === tab.id;
            return (
              <button
                key={String(tab.id)}
                type="button"
                onClick={() => setRoastFilter(tab.id)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[#304e42] text-[#f4f3ee]"
                    : "bg-[#dad7ce]/55 text-[#304e42] hover:bg-[#a1b18c]/35"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#355a42]">
            Default Form:
          </span>
          <div className="inline-flex rounded-full bg-[#dad7ce]/60 p-1">
            {(["powder", "granules"] as const).map((form) => {
              const active = preferredForm === form;
              return (
                <button
                  key={form}
                  type="button"
                  onClick={() => setPreferredForm(form)}
                  className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold capitalize transition-colors ${
                    active
                      ? "bg-[#52805a] text-[#f4f3ee]"
                      : "text-[#355a42] hover:text-[#304e42]"
                  }`}
                >
                  {form}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
        {filteredProducts.map((product) => (
          <ProductCard
            key={`${product.id}-${preferredForm}`}
            product={product}
            defaultForm={preferredForm}
          />
        ))}
      </div>

      {/* Roast Comparison Matrix */}
      <div className="overflow-hidden rounded-3xl border border-[#304e42]/15 bg-white shadow-xs">
        <div className="border-b border-[#dad7ce]/20 bg-[#304e42] px-6 py-5 text-[#f4f3ee]">
          <h2 className="text-lg font-semibold tracking-tight">
            Roast Comparison — 3X vs. 6X vs. 9X vs. 12X
          </h2>
          <p className="mt-1 text-xs text-[#dad7ce]">
            All four roasts are offered in both Powder and Granules inside
            every listing.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[740px] text-left text-sm">
            <thead className="border-b border-[#304e42]/12 bg-[#dad7ce]/45 text-xs uppercase tracking-wider text-[#304e42]">
              <tr>
                <th className="px-6 py-3.5 font-semibold">Metric</th>
                <th className="px-6 py-3.5 font-semibold">3X Roasted</th>
                <th className="px-6 py-3.5 font-semibold">6X Roasted</th>
                <th className="px-6 py-3.5 font-semibold">9X Master Purple</th>
                <th className="px-6 py-3.5 font-semibold">12X Sovereign</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#304e42]/10 text-[#355a42]">
              <tr>
                <td className="px-6 py-3.5 font-medium">Kiln Firings</td>
                <td className="px-6 py-3.5">3 Cycles (9 Days)</td>
                <td className="px-6 py-3.5">6 Cycles (18 Days)</td>
                <td className="px-6 py-3.5 font-semibold text-[#304e42]">
                  9 Cycles (30+ Days)
                </td>
                <td className="px-6 py-3.5 font-semibold text-[#304e42]">
                  12 Cycles (40+ Days)
                </td>
              </tr>
              <tr>
                <td className="px-6 py-3.5 font-medium">Peak Temperature</td>
                <td className="px-6 py-3.5">~800°C</td>
                <td className="px-6 py-3.5">~1,000°C</td>
                <td className="px-6 py-3.5 font-semibold text-[#304e42]">
                  1,350°C+ (Molten)
                </td>
                <td className="px-6 py-3.5 font-semibold text-[#304e42]">
                  1,500°C+ (Sovereign)
                </td>
              </tr>
              <tr>
                <td className="px-6 py-3.5 font-medium">Alkaline pH</td>
                <td className="px-6 py-3.5">9.6 pH</td>
                <td className="px-6 py-3.5">10.4 pH</td>
                <td className="px-6 py-3.5 font-semibold text-[#304e42]">
                  11.2 pH
                </td>
                <td className="px-6 py-3.5 font-semibold text-[#304e42]">
                  11.6 pH
                </td>
              </tr>
              <tr>
                <td className="px-6 py-3.5 font-medium">Mineral Color</td>
                <td className="px-6 py-3.5">Warm Ivory-Alabaster</td>
                <td className="px-6 py-3.5">Smoked Amber-Ash</td>
                <td className="px-6 py-3.5">Amethyst-Charcoal Purple</td>
                <td className="px-6 py-3.5">Deep Royal Amethyst</td>
              </tr>
              <tr>
                <td className="px-6 py-3.5 font-medium">Available Forms</td>
                <td className="px-6 py-3.5">Powder & Granules</td>
                <td className="px-6 py-3.5">Powder & Granules</td>
                <td className="px-6 py-3.5">Powder & Granules</td>
                <td className="px-6 py-3.5">Powder & Granules</td>
              </tr>
              <tr>
                <td className="px-6 py-3.5 font-medium">Ideal Daily Use</td>
                <td className="px-6 py-3.5">Cooking, oral care & smoothies</td>
                <td className="px-6 py-3.5">Broths, tonics & plating</td>
                <td className="px-6 py-3.5">Alkaline rituals & fine dining</td>
                <td className="px-6 py-3.5">Concentrated wellness & cellar</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
