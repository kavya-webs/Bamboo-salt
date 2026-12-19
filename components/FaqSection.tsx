"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { BAMU_FAQS } from "@/lib/faqs";
import { BambooNodeDivider, BambooStalkDecor } from "./BambooSaltMotifs";

const HOME_FAQS = BAMU_FAQS.filter((item) => item.featuredOnHome);

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faqs"
      className="relative scroll-mt-20 overflow-hidden border-t border-[#10381e]/10 bg-[#fcfbf5] pb-24 pt-16 text-[#0a2e16] sm:pb-32 sm:pt-24"
    >
      <BambooStalkDecor
        tone="light"
        side="left"
        className="absolute -bottom-8 -left-10 h-64 w-44 opacity-18"
      />
      <BambooStalkDecor
        tone="light"
        side="right"
        className="absolute -bottom-8 -right-10 h-64 w-44 opacity-18"
      />

      <div className="relative z-10 mx-auto w-full max-w-4xl px-5 sm:px-8">
        <BambooNodeDivider className="mb-10" />

        <div className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#1b7a34]">
            <span>06</span>
            <span className="h-1 w-1 rounded-full bg-[#1b7a34]" />
            <span>FAQs</span>
          </div>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0a2e16] sm:text-5xl">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#2f523a] sm:text-base">
            Everything you need to know about our roasting tiers, Powder vs.
            Granules textures, and daily mineral rituals.
          </p>
        </div>

        <div className="divide-y divide-[#14230d]/12 border-y border-[#14230d]/12 bg-white/55 px-4 backdrop-blur-[1px] sm:px-6">
          {HOME_FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.id} className="py-5 sm:py-6">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                >
                  <span className="text-base font-semibold text-[#0a2e16] sm:text-lg">
                    {item.question}
                  </span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#1b7a34]/25 text-[#1b7a34] transition-colors">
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
                    <p className="max-w-3xl text-sm leading-relaxed text-[#2f523a] sm:text-base">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/faqs"
            className="inline-flex items-center gap-2 rounded-full border border-[#10381e]/20 bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0a2e16] transition-colors hover:border-[#1b7a34] hover:bg-[#eef8e4]"
          >
            View All 12 FAQs
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
