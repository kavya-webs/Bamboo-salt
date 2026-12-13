"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Calendar, Minus, Plus, Search } from "lucide-react";
import { BAMU_FAQS, FAQ_CATEGORIES, type FaqCategory } from "@/lib/faqs";

export default function FaqPageClient() {
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory | "All">(
    "All"
  );
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(BAMU_FAQS[0]?.id ?? null);

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BAMU_FAQS.filter((item) => {
      const catOk =
        selectedCategory === "All" || item.category === selectedCategory;
      const textOk =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return catOk && textOk;
    });
  }, [query, selectedCategory]);

  return (
    <div className="space-y-8">
      {/* Category Pills & Search */}
      <div className="flex flex-col gap-4 rounded-3xl border border-[#14230d]/10 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="flex flex-wrap gap-2">
            {(["All", ...FAQ_CATEGORIES] as const).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    active
                      ? "bg-[#09160d] text-[#e8cd8b] shadow-xs"
                      : "border border-[#14230d]/15 bg-[#faf8ef] text-[#324729] hover:border-[#4c881c]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5b6f4e]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search roasting, pH, shipping..."
              className="w-full rounded-full border border-[#14230d]/15 bg-[#faf8ef] py-2 pl-10 pr-4 text-sm text-[#14230d] placeholder:text-[#6e7e64] focus:border-[#4c881c] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Accordion List */}
      {filteredFaqs.length === 0 ? (
        <div className="rounded-3xl border border-[#14230d]/10 bg-white p-10 text-center">
          <p className="text-base font-medium text-[#14230d]">
            No questions matched &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
            }}
            className="mt-4 cursor-pointer rounded-full bg-[#09160d] px-5 py-2 text-xs font-semibold text-[#e8cd8b]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="divide-y divide-[#14230d]/12 rounded-3xl border border-[#14230d]/10 bg-white px-6 shadow-xs sm:px-8">
          {filteredFaqs.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-5 sm:py-6">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-start justify-between gap-4 text-left"
                >
                  <div className="space-y-1">
                    <span className="inline-block rounded-full bg-[#e3efc9] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#26470e]">
                      {item.category}
                    </span>
                    <h2 className="text-base font-semibold text-[#14230d] sm:text-lg">
                      {item.question}
                    </h2>
                  </div>

                  <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#14230d]/15 text-[#14230d] transition-colors">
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
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Inquiry CTA Banner */}
      <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#d8b36a]/30 bg-[#09160d] p-7 text-[#f7f3da] sm:flex-row sm:items-center sm:p-9">
        <div className="space-y-1.5">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e8cd8b]">
            Still Have Specific Questions?
          </span>
          <h3 className="text-xl font-semibold sm:text-2xl">
            Schedule a 1-on-1 Consultation with Our Kiln Specialist
          </h3>
          <p className="max-w-xl text-sm text-[#b9c6a3]">
            Submit your contact details on our Inquiry page and pick a live
            Calendly slot for product tasting samples, private-label quotes, or
            mineral lab certificates.
          </p>
        </div>

        <Link
          href="/inquiry"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#e8cd8b] px-6 py-3 text-sm font-semibold text-[#09160d] transition-colors hover:bg-[#cbe970]"
        >
          <Calendar className="h-4 w-4" />
          Book Inquiry Call
        </Link>
      </div>
    </div>
  );
}
