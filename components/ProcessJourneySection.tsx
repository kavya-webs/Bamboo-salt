"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Flame, Gem, Layers, Leaf, Sparkles } from "lucide-react";
import { BAMBU_PROCESS_STEPS } from "@/lib/processSteps";

const SVG_W = 1000;
const SVG_H = 2200;

// Wide S-curve wrapping cleanly outside each [Text + Image] pair (x=80 left <-> x=920 right)
const JOURNEY_PATH_D = [
  "M 500 20",
  "C 500 110, 80 80, 80 260",
  "C 80 480, 920 470, 920 690",
  "C 920 910, 80 900, 80 1120",
  "C 80 1340, 920 1330, 920 1550",
  "C 920 1770, 80 1760, 80 1960",
  "C 80 2110, 500 2090, 500 2175",
].join(" ");

const STEP_NODES = [
  { xPct: 8, yPct: 260 / 22 }, // 11.82% (full left)
  { xPct: 92, yPct: 690 / 22 }, // 31.36% (full right)
  { xPct: 8, yPct: 1120 / 22 }, // 50.91% (full left)
  { xPct: 92, yPct: 1550 / 22 }, // 70.45% (full right)
  { xPct: 8, yPct: 1960 / 22 }, // 89.09% (full left)
];

const STEP_ICONS = [Sparkles, Layers, Flame, Gem, Leaf];

export default function ProcessJourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const activePathRef = useRef<SVGPathElement>(null);
  const travelerRef = useRef<HTMLDivElement>(null);
  const mobileLineRef = useRef<HTMLDivElement>(null);
  const mobileTravelerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateCurve = () => {
      const track = trackRef.current;
      const pathEl = activePathRef.current;
      const traveler = travelerRef.current;
      const mobileLine = mobileLineRef.current;
      const mobileTraveler = mobileTravelerRef.current;

      if (track) {
        const rect = track.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const startY = vh * 0.68;
        const totalDist = Math.max(1, rect.height - vh * 0.15);
        const raw = (startY - rect.top) / totalDist;
        const clamped = Math.min(1, Math.max(0, raw));

        // Desktop S-curve tracing
        if (pathEl) {
          const len = pathEl.getTotalLength();
          pathEl.style.strokeDasharray = `${len}`;
          pathEl.style.strokeDashoffset = `${len * (1 - clamped)}`;

          if (traveler) {
            const pt = pathEl.getPointAtLength(len * clamped);
            traveler.style.left = `${(pt.x / SVG_W) * 100}%`;
            traveler.style.top = `${(pt.y / SVG_H) * 100}%`;
            traveler.style.opacity = clamped > 0.005 ? "1" : "0.85";
          }
        }

        // Mobile vertical left-rail tracing
        if (mobileLine) {
          mobileLine.style.height = `${clamped * 100}%`;
        }
        if (mobileTraveler) {
          mobileTraveler.style.top = `${clamped * 100}%`;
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

  // Pick active step icon for the mobile traveling crest badge
  const activeStepIdx = Math.min(
    BAMBU_PROCESS_STEPS.length - 1,
    Math.max(
      0,
      BAMBU_PROCESS_STEPS.reduce(
        (acc, s, i) => (progress >= s.threshold - 0.08 ? i : acc),
        0
      )
    )
  );
  const MobileActiveIcon = STEP_ICONS[activeStepIdx];

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative overflow-hidden bg-[#09160d] pb-20 pt-8 text-[#f7f3da] sm:pt-14"
    >
      {/* Ambient Bamboo Forest & Warm Ember Aura (Seamless from Hero #09160d) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute left-1/2 top-28 h-[480px] w-[820px] -translate-x-1/2 rounded-full opacity-35 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(76,136,28,0.28) 0%, rgba(215,181,109,0.16) 40%, rgba(9,22,13,0) 72%)",
          }}
        />

        {/* Floating Bamboo Leaf Sprigs (Desktop) */}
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

      {/* Section Header with Continuous Descending Forest Thread */}
      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-6">
        {/* Continuous vertical dashed stem bridging Hero/About seamlessly into Process */}
        <div className="mx-auto mb-6 flex flex-col items-center">
          <span className="h-10 border-l border-dashed border-[#d7b56d]/50 sm:h-14" />
          <span className="mt-1 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#d7b56d]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#d7b56d]" />
          </span>
        </div>

        <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.24em] text-[#d7b56d]">
          <span>02</span>
          <span className="h-1 w-1 rounded-full bg-[#d7b56d]" />
          <span>Process</span>
        </div>
        <h2 className="mt-4 text-4xl font-medium leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
          How 9X Bamboo Salt Moves
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#b9c6a3] sm:text-base">
          Five stages of sea, wild bamboo, red mountain clay, and 1,500°C
          pinewood fire.
        </p>

        {/* Starting Crest Badge (Desktop) */}
        <div className="mx-auto mt-10 hidden h-14 w-14 items-center justify-center rounded-full border border-[#d7b56d]/45 bg-[#122616] text-[#d7b56d] shadow-[0_0_28px_rgba(215,181,109,0.22)] md:flex">
          <Leaf className="h-5 w-5" />
        </div>
      </div>

      {/* Winding Journey Track (Desktop S-Curve / Mobile Left Vertical Rail) */}
      <div
        ref={trackRef}
        className="relative mx-auto mt-10 max-w-6xl px-5 sm:px-10 md:mt-2 md:h-[2500px]"
      >
        {/* Mobile Vertical Left Rail */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 left-9 top-2 w-px md:hidden"
        >
          {/* Faint dashed guide rail */}
          <div className="absolute inset-0 border-l border-dashed border-[#d7b56d]/30" />

          {/* Scroll-drawn solid glowing golden rail */}
          <div
            ref={mobileLineRef}
            className="absolute left-0 top-0 w-[2px] -translate-x-[0.5px] bg-[#d7b56d] shadow-[0_0_10px_rgba(215,181,109,0.6)]"
            style={{ height: "0%" }}
          />

          {/* Mobile Traveling Circular Crest Badge */}
          <div
            ref={mobileTravelerRef}
            className="absolute left-0 z-20 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#f6efcb]/80 bg-[#d7b56d] text-[#14130a] shadow-[0_0_22px_rgba(215,181,109,0.65)]"
            style={{ top: "0%" }}
          >
            <MobileActiveIcon className="h-4 w-4" />
          </div>
        </div>

        {/* Desktop S-Curve SVG Layer */}
        <svg
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
        >
          <path
            d={JOURNEY_PATH_D}
            fill="none"
            stroke="rgba(215, 181, 109, 0.22)"
            strokeWidth="2"
            strokeDasharray="6 8"
          />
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

        {/* Desktop Traveling Circular Crest Badge */}
        <div
          ref={travelerRef}
          aria-hidden="true"
          className="pointer-events-none absolute z-20 hidden h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#f6efcb]/70 bg-[#122616] text-[#f6efcb] shadow-[0_0_24px_rgba(215,181,109,0.55)] md:flex"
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
                  ? "scale-105 border-[#d7b56d] bg-[#132917] text-[#d7b56d] shadow-[0_0_22px_rgba(215,181,109,0.4)]"
                  : "scale-95 border-[#cbe970]/20 bg-[#0d1e12] text-white/30"
              }`}
              style={{ left: `${node.xPct}%`, top: `${node.yPct}%` }}
            >
              <Icon className="h-4 w-4" />
            </div>
          );
        })}

        {/* 5 Milestone Rows */}
        <div className="relative z-10 flex flex-col gap-16 pl-12 md:block md:h-full md:pl-0">
          {BAMBU_PROCESS_STEPS.map((item, idx) => {
            const isActive = progress >= item.threshold - 0.06;
            const node = STEP_NODES[idx];
            const isTextLeft = item.align === "left";

            return (
              <div
                key={item.step}
                className={`relative transition-all duration-700 md:absolute md:top-[var(--desktop-top)] md:-translate-y-1/2 ${
                  isTextLeft
                    ? "md:left-[21%] md:right-[6%]"
                    : "md:left-[6%] md:right-[21%]"
                } ${
                  isActive
                    ? "translate-y-0 opacity-100"
                    : "opacity-90 md:translate-y-6 md:opacity-25"
                }`}
                style={
                  {
                    "--desktop-top": `${node.yPct}%`,
                  } as React.CSSProperties
                }
              >
                <div className="grid items-center gap-5 md:grid-cols-12 md:gap-10">
                  {/* Text Column (order-2 on mobile; left-aligned on odd steps, right-aligned on even steps) */}
                  <div
                    className={`relative order-2 space-y-2.5 md:space-y-3 ${
                      isTextLeft
                        ? "md:order-1 md:col-span-6 md:text-left"
                        : "md:order-2 md:col-span-6 md:text-right"
                    }`}
                  >
                    {/* Mobile Rail Milestone Dot aligned with step number */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-8 top-1.5 flex h-3 w-3 -translate-x-1/2 items-center justify-center rounded-full border transition-all duration-300 md:hidden ${
                        isActive
                          ? "border-[#d7b56d] bg-[#d7b56d] shadow-[0_0_10px_rgba(215,181,109,0.8)]"
                          : "border-[#d7b56d]/40 bg-[#09160d]"
                      }`}
                    />

                    <div
                      className={`flex flex-wrap items-center gap-2.5 ${
                        isTextLeft ? "md:justify-start" : "md:justify-end"
                      }`}
                    >
                      <span className="text-xs font-semibold tracking-[0.2em] text-[#d7b56d] tabular-nums">
                        {item.step}
                      </span>
                      <span className="text-[11px] font-medium uppercase tracking-wider text-[#9ba889]">
                        {item.meta}
                      </span>
                    </div>

                    <h3 className="text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
                      {item.title}
                    </h3>

                    <p className="text-xs font-medium text-[#cbe970]/90">
                      {item.subtitle}
                    </p>

                    <p className="text-sm leading-relaxed text-[#b5baa8]">
                      {item.description}
                    </p>
                  </div>

                  {/* Image Column (order-1 on mobile; right on odd steps, left on even steps) */}
                  <div
                    className={`order-1 ${
                      isTextLeft
                        ? "md:order-2 md:col-span-6"
                        : "md:order-1 md:col-span-6"
                    }`}
                  >
                    <div
                      className={`group relative aspect-[16/10] overflow-hidden rounded-2xl border transition-all duration-700 ${
                        isActive
                          ? "scale-100 border-[#d7b56d]/35 shadow-[0_18px_50px_rgba(0,0,0,0.65)]"
                          : "scale-[0.98] border-white/15 md:scale-[0.96] md:border-white/10"
                      }`}
                    >
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 768px) 90vw, 34vw"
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

      {/* Kinetic Journey Marquee */}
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
