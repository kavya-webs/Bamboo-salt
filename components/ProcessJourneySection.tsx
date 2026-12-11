"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Flame, Gem, Layers, Leaf, Sparkles } from "lucide-react";
import { BAMBU_PROCESS_STEPS } from "@/lib/processSteps";

const SVG_W = 1000;
const SVG_H = 2200;

// Smooth symmetrical S-curve down the center corridor (x: 380 <-> 620)
const JOURNEY_PATH_D = [
  "M 500 30",
  "C 500 130, 380 140, 380 260",
  "C 380 430, 620 500, 620 690",
  "C 620 880, 380 930, 380 1120",
  "C 380 1310, 620 1360, 620 1550",
  "C 620 1740, 380 1790, 380 1960",
  "C 380 2070, 500 2090, 500 2170",
].join(" ");

// Node coordinates matching each step's exact point along the S-curve
const STEP_NODES = [
  { xPct: 38, yPct: 260 / 22 }, // 11.82%
  { xPct: 62, yPct: 690 / 22 }, // 31.36%
  { xPct: 38, yPct: 1120 / 22 }, // 50.91%
  { xPct: 62, yPct: 1550 / 22 }, // 70.45%
  { xPct: 38, yPct: 1960 / 22 }, // 89.09%
];

const STEP_ICONS = [Sparkles, Layers, Flame, Gem, Leaf];

export default function ProcessJourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const activePathRef = useRef<SVGPathElement>(null);
  const travelerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateCurve = () => {
      const track = trackRef.current;
      const pathEl = activePathRef.current;
      const traveler = travelerRef.current;

      if (track && pathEl) {
        const rect = track.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        // Start drawing when track top reaches 68% viewport height; finish near bottom
        const startY = vh * 0.68;
        const totalDist = Math.max(1, rect.height - vh * 0.15);
        const raw = (startY - rect.top) / totalDist;
        const clamped = Math.min(1, Math.max(0, raw));

        const len = pathEl.getTotalLength();
        pathEl.style.strokeDasharray = `${len}`;
        pathEl.style.strokeDashoffset = `${len * (1 - clamped)}`;

        if (traveler) {
          const pt = pathEl.getPointAtLength(len * clamped);
          traveler.style.left = `${(pt.x / SVG_W) * 100}%`;
          traveler.style.top = `${(pt.y / SVG_H) * 100}%`;
          traveler.style.opacity = clamped > 0.005 ? "1" : "0.85";
        }

        setProgress((prev) =>
          Math.abs(prev - clamped) > 0.008 ? clamped : prev
        );
      }

      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateCurve);
    };

    updateCurve();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative overflow-hidden border-t border-white/10 bg-[#080905] pb-20 pt-24 text-white sm:pt-32"
    >
      {/* Ambient Bamboo & Salt Background Motifs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Soft forest & kiln ambient glows */}
        <div
          className="absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(215,181,109,0.22) 0%, rgba(12,25,7,0) 70%)",
          }}
        />

        {/* Floating Bamboo Leaf Sprigs */}
        <svg
          viewBox="0 0 120 180"
          className="animate-bamboo-sway absolute left-3 top-[16%] hidden h-36 w-24 text-[#cbe970]/20 lg:block"
        >
          <path
            d="M15,165 Q45,90 80,15"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M52,75 C22,68 10,48 8,28 C30,36 46,52 52,75 Z"
            fill="currentColor"
          />
          <path
            d="M66,46 C94,40 108,24 114,8 C94,14 78,28 66,46 Z"
            fill="currentColor"
          />
          <path
            d="M36,118 C64,114 82,102 92,86 C72,92 52,102 36,118 Z"
            fill="currentColor"
          />
        </svg>

        <svg
          viewBox="0 0 120 180"
          className="animate-bamboo-sway absolute right-4 top-[52%] hidden h-40 w-24 text-[#d7b56d]/20 lg:block"
          style={{ animationDelay: "1.6s" }}
        >
          <path
            d="M105,165 Q75,90 40,15"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M68,75 C98,68 110,48 112,28 C90,36 74,52 68,75 Z"
            fill="currentColor"
          />
          <path
            d="M54,46 C26,40 12,24 6,8 C26,14 42,28 54,46 Z"
            fill="currentColor"
          />
        </svg>

        {/* Floating Faceted Salt Crystals */}
        <svg
          viewBox="0 0 64 64"
          className="animate-crystal-float absolute right-10 top-[14%] hidden h-10 w-10 text-[#f6efcb]/25 md:block"
        >
          <polygon
            points="32,4 56,22 48,56 16,56 8,22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <polyline
            points="8,22 32,32 56,22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <line
            x1="32"
            y1="32"
            x2="32"
            y2="56"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>

        <svg
          viewBox="0 0 64 64"
          className="animate-crystal-float absolute left-10 top-[74%] hidden h-12 w-12 text-[#a87cc3]/30 md:block"
          style={{ animationDelay: "1.2s" }}
        >
          <polygon
            points="32,6 54,26 42,58 22,58 10,26"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <polyline
            points="10,26 32,34 54,26"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      {/* Section Header */}
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.24em] text-[#d7b56d]">
          <span>02</span>
          <span className="h-1 w-1 rounded-full bg-[#d7b56d]" />
          <span>Process</span>
        </div>
        <h2 className="mt-4 text-4xl font-medium tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
          How 9X Bamboo Salt Moves
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#a8ad9d] sm:text-base">
          Five stages of sea, wild bamboo, red mountain clay, and 1,500°C
          pinewood fire.
        </p>

        {/* Starting Crest Badge */}
        <div className="mx-auto mt-10 flex h-14 w-14 items-center justify-center rounded-full border border-[#d7b56d]/45 bg-[#18170f] text-[#d7b56d] shadow-[0_0_28px_rgba(215,181,109,0.22)]">
          <Leaf className="h-5 w-5" />
        </div>
      </div>

      {/* S-Curve Winding Track & Alternating Milestones */}
      <div
        ref={trackRef}
        className="relative mx-auto mt-2 max-w-6xl px-6 sm:px-10 md:h-[2150px]"
      >
        {/* Desktop S-Curve SVG Layer */}
        <svg
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
        >
          {/* Faint Dashed Guide Path */}
          <path
            d={JOURNEY_PATH_D}
            fill="none"
            stroke="rgba(215, 181, 109, 0.22)"
            strokeWidth="2"
            strokeDasharray="6 8"
          />
          {/* Scroll-Drawn Glowing Path */}
          <path
            ref={activePathRef}
            d={JOURNEY_PATH_D}
            fill="none"
            stroke="#d7b56d"
            strokeWidth="2.5"
            strokeLinecap="round"
            style={{
              filter: "drop-shadow(0 0 8px rgba(215,181,109,0.45))",
            }}
          />
        </svg>

        {/* Traveling Circular Crest Badge riding along the S-Curve */}
        <div
          ref={travelerRef}
          aria-hidden="true"
          className="pointer-events-none absolute z-20 hidden h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#f6efcb]/70 bg-[#1c190f] text-[#f6efcb] shadow-[0_0_24px_rgba(215,181,109,0.55)] md:flex"
          style={{ left: "50%", top: "1.36%" }}
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[#cbe970] shadow-[0_0_10px_#cbe970]" />
        </div>

        {/* Desktop Station Rings anchored along S-Curve */}
        {BAMBU_PROCESS_STEPS.map((item, idx) => {
          const node = STEP_NODES[idx];
          const Icon = STEP_ICONS[idx];
          const reached = progress >= item.threshold - 0.04;
          return (
            <div
              key={`node-${item.step}`}
              aria-hidden="true"
              className={`pointer-events-none absolute z-10 hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-all duration-500 md:flex ${
                reached
                  ? "scale-105 border-[#d7b56d] bg-[#1a180d] text-[#d7b56d] shadow-[0_0_22px_rgba(215,181,109,0.4)]"
                  : "scale-95 border-white/15 bg-[#0e100b] text-white/30"
              }`}
              style={{ left: `${node.xPct}%`, top: `${node.yPct}%` }}
            >
              <Icon className="h-4 w-4" />
            </div>
          );
        })}

        {/* 5 Milestone Rows */}
        <div className="relative z-10 flex flex-col gap-16 pt-12 md:block md:h-full md:pt-0">
          {BAMBU_PROCESS_STEPS.map((item, idx) => {
            const isActive = progress >= item.threshold - 0.06;
            const node = STEP_NODES[idx];
            const isTextLeft = item.align === "left";

            return (
              <div
                key={item.step}
                className={`relative border-l border-[#d7b56d]/25 pl-6 transition-all duration-700 md:absolute md:left-0 md:right-0 md:[top:var(--desktop-top)] md:-translate-y-1/2 md:border-l-0 md:pl-0 ${
                  isActive
                    ? "translate-y-0 opacity-100"
                    : "md:translate-y-6 md:opacity-25"
                }`}
                style={
                  {
                    "--desktop-top": `${node.yPct}%`,
                  } as React.CSSProperties
                }
              >
                <div className="grid items-center gap-6 md:grid-cols-12 md:gap-8">
                  {/* Text Column */}
                  <div
                    className={`space-y-3 ${
                      isTextLeft
                        ? "md:col-span-4 md:col-start-1"
                        : "md:order-2 md:col-span-4 md:col-start-9"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs font-semibold tracking-[0.2em] text-[#d7b56d] tabular-nums">
                        {item.step}
                      </span>
                      <span className="text-[11px] font-medium uppercase tracking-wider text-[#9ba889]">
                        {item.meta}
                      </span>
                    </div>

                    <h3 className="text-3xl font-medium tracking-tight text-white sm:text-4xl">
                      {item.title}
                    </h3>

                    <p className="text-xs font-medium text-[#cbe970]/90">
                      {item.subtitle}
                    </p>

                    <p className="text-sm leading-relaxed text-[#b5baa8]">
                      {item.description}
                    </p>
                  </div>

                  {/* Center S-Curve Corridor Spacer on Desktop */}
                  <div className="hidden md:col-span-4 md:col-start-5 md:block" />

                  {/* Image Column */}
                  <div
                    className={`${
                      isTextLeft
                        ? "md:col-span-4 md:col-start-9"
                        : "md:order-1 md:col-span-4 md:col-start-1"
                    }`}
                  >
                    <div
                      className={`group relative aspect-[16/10] overflow-hidden rounded-2xl border transition-all duration-700 ${
                        isActive
                          ? "scale-100 border-[#d7b56d]/35 shadow-[0_18px_50px_rgba(0,0,0,0.65)]"
                          : "scale-[0.96] border-white/10"
                      }`}
                    >
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 34vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Kinetic Journey Marquee (mirrors reference bottom band) */}
      <div className="relative mt-20 overflow-hidden border-y border-white/10 py-6">
        <div className="animate-journey-marquee flex w-max items-center gap-10 whitespace-nowrap text-3xl font-normal tracking-tight text-white/90 sm:text-5xl">
          <span>From sea to sacred purple</span>
          <span className="text-[#d7b56d]">→</span>
          <span>Nine times pinewood fired</span>
          <span className="text-[#d7b56d]">→</span>
          <span>Pure alkaline mineral vitality</span>
          <span className="text-[#d7b56d]">→</span>
          <span>From sea to sacred purple</span>
          <span className="text-[#d7b56d]">→</span>
          <span>Nine times pinewood fired</span>
          <span className="text-[#d7b56d]">→</span>
          <span>Pure alkaline mineral vitality</span>
          <span className="text-[#d7b56d]">→</span>
        </div>
      </div>

      {/* Bottom CTA into Shop */}
      <div className="mx-auto mt-14 flex max-w-4xl flex-col items-center justify-center gap-4 px-6 text-center">
        <p className="text-sm text-[#a8ad9d]">
          Experience 3X, 6X, and Master 9X Roasted Bamboo Salt in Powder or
          Granules.
        </p>
        <Link
          href="/shop"
          className="group inline-flex items-stretch shadow-2xl"
        >
          <span className="flex items-center bg-[#f6efcb] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#0c1907] transition-colors group-hover:bg-white">
            Explore Collection
          </span>
          <span className="flex items-center justify-center border border-l-0 border-[#f6efcb]/40 bg-[#15240d] px-4 py-3.5 text-[#f6efcb] transition-colors group-hover:bg-[#223915]">
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </Link>
      </div>
    </section>
  );
}
