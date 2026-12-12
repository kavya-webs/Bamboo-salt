"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

const HOME_FAQS = [
  {
    q: "What is the difference between 3X, 6X, 9X, and 12X Roasted Bamboo Salt?",
    a: "Each number reflects how many times sun-dried West Sea solar salt is packed into fresh 3-year bamboo trunks, sealed in Hwangto clay, and roasted over pinewood. 3X (800°C) offers bright daily salinity; 6X (1,000°C) adds rich smoky umami; 9X (1,350°C+) melts into purple Bamboo Salt Stone; and 12X (1,500°C+) extends that molten fusion for maximum trace mineral density and 11.6 alkaline pH.",
  },
  {
    q: "Should I pick Powder form or Granules form?",
    a: "Both forms deliver the exact same mineral purity. Choose Powder for instant dissolution in warm morning water, herbal tea, matcha, smoothies, or tooth brushing. Choose Granules for slow-dissolving crystal rituals, gourmet dish finishing, and bone broths.",
  },
  {
    q: "Why does 9X and 12X Bamboo Salt turn purple?",
    a: "On the ninth through twelfth firings, kiln draft and resinous pinewood push temperatures past 1,350°C–1,500°C, melting the salt into glowing lava. As it cools inside the bamboo-clay matrix, natural mineral and sulfur transformations give the hardened stone its prized amethyst-purple hue.",
  },
  {
    q: "How do I use Bamu Bamboo Salt daily?",
    a: "Stir 1/4 teaspoon of 3X or 6X Powder into warm water or finish roasted vegetables with Granules. For higher alkaline support, dissolve 9X or 12X Powder in warm water on an empty stomach or allow a single granule to dissolve slowly on the tongue.",
  },
  {
    q: "Do you offer wholesale or bulk kiln orders?",
    a: "Yes—visit our Bulk Orders page to request 1 kg pouches, 5 kg buckets, 25 kg drums, or tasting sample kits across 3X, 6X, 9X, and 12X in Powder and Granules.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faqs"
      className="scroll-mt-20 border-t border-[#14230d]/10 bg-[#faf8f0] pb-24 pt-16 text-[#14230d] sm:pb-32 sm:pt-24"
    >
      <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
        <div className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#4c881c]">
            <span>05</span>
            <span className="h-1 w-1 rounded-full bg-[#4c881c]" />
            <span>FAQs</span>
          </div>
          <h2 className="mt-3 text-3xl font-medium tracking-tight text-[#14230d] sm:text-5xl">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#4c5d41] sm:text-base">
            Everything you need to know about our roasting tiers, Powder vs.
            Granules textures, and daily mineral rituals.
          </p>
        </div>

        <div className="divide-y divide-[#14230d]/12 border-y border-[#14230d]/12">
          {HOME_FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className="py-5 sm:py-6">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                >
                  <span className="text-base font-medium text-[#14230d] sm:text-lg">
                    {item.q}
                  </span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#14230d]/15 text-[#14230d] transition-colors">
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] pt-3 opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-3xl text-sm leading-relaxed text-[#4c5d41] sm:text-base">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
