"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Calendar, Clock, Search } from "lucide-react";
import {
  BAMU_INSIGHTS,
  INSIGHT_CATEGORIES,
  type InsightCategory,
} from "@/lib/insights";

export default function InsightsClient() {
  const [selectedCategory, setSelectedCategory] = useState<
    InsightCategory | "All"
  >("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filtered = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return BAMU_INSIGHTS.filter((article) => {
      const catMatch =
        selectedCategory === "All" || article.category === selectedCategory;
      const queryMatch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.keywords.some((kw) => kw.toLowerCase().includes(q));
      return catMatch && queryMatch;
    });
  }, [selectedCategory, searchTerm]);

  return (
    <div className="space-y-10">
      {/* Category & Search Toolbar */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#304e42]/12 bg-white p-5 shadow-xs md:flex-row md:items-center">
        <div className="flex flex-wrap gap-2">
          {(["All", ...INSIGHT_CATEGORIES] as const).map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  active
                    ? "bg-[#304e42] text-[#dad7ce] shadow-xs"
                    : "border border-[#304e42]/20 bg-[#f4f3ee] text-[#355a42] hover:border-[#52805a]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52805a]" />
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search pH, kiln, 9X purple..."
            className="w-full rounded-full border border-[#304e42]/20 bg-[#f4f3ee] py-2 pl-10 pr-4 text-sm text-[#304e42] placeholder:text-[#52805a] focus:border-[#52805a] focus:outline-none"
          />
        </div>
      </div>

      {/* Article Cards */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-[#304e42]/12 bg-white p-12 text-center">
          <BookOpen className="mx-auto mb-3 h-7 w-7 text-[#52805a]" />
          <p className="text-base font-semibold text-[#304e42]">
            No insights matched your search.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSearchTerm("");
            }}
            className="mt-4 cursor-pointer rounded-full bg-[#304e42] px-5 py-2 text-xs font-semibold text-[#dad7ce]"
          >
            Show All Articles
          </button>
        </div>
      ) : (
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <article
              key={article.slug}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#304e42]/15 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#52805a] hover:shadow-lg"
            >
              <Link
                href={`/insights/${article.slug}`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-[#304e42]"
              >
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1e332a]/60 via-transparent to-transparent" />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-[#304e42]/90 px-3 py-1 text-[11px] font-semibold text-[#dad7ce] backdrop-blur-xs">
                  {article.category}
                </span>
              </Link>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center gap-3 text-[11px] font-medium text-[#52805a]">
                    <span>{article.publishedAt}</span>
                    <span>&bull;</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {article.readTime}
                    </span>
                  </div>

                  <Link
                    href={`/insights/${article.slug}`}
                    className="mt-2.5 block text-lg font-semibold leading-snug text-[#304e42] transition-colors group-hover:text-[#52805a]"
                  >
                    {article.title}
                  </Link>

                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#355a42]">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#304e42]/12 pt-3.5">
                  <span className="text-[11px] font-medium text-[#52805a]">
                    {article.author}
                  </span>
                  <Link
                    href={`/insights/${article.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#304e42] transition-colors hover:text-[#52805a]"
                  >
                    Read
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Consultation / Wholesale CTA */}
      <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#a1b18c]/35 bg-[#304e42] p-7 text-[#f4f3ee] sm:flex-row sm:items-center sm:p-9">
        <div className="space-y-1.5">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a1b18c]">
            Trade & Formulation Advisory
          </span>
          <h3 className="text-xl font-semibold sm:text-2xl">
            Want Lab Assays or Sample Kits for Your Brand?
          </h3>
          <p className="max-w-xl text-sm text-[#dad7ce]">
            Fill in your organization info on our Inquiry page to schedule a
            direct Calendly briefing with Bamu.
          </p>
        </div>

        <Link
          href="/inquiry"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#dad7ce] px-6 py-3 text-sm font-semibold text-[#304e42] transition-colors hover:bg-[#a1b18c]"
        >
          <Calendar className="h-4 w-4" />
          Schedule via Calendly
        </Link>
      </div>
    </div>
  );
}
