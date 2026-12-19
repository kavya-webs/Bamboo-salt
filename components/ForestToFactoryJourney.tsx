"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  Flame,
  Gem,
  Layers,
  Leaf,
  Sparkles,
} from "lucide-react";
import { BAMBU_PROCESS_STEPS } from "@/lib/processSteps";
import { BambooStalkDecor, SaltCrystalCluster } from "./BambooSaltMotifs";

const STEP_META = [
  {
    icon: Sparkles,
    zone: "Damyang Grove",
    turnDir: 1, // enters turning right
    glow: "rgba(118, 232, 66, 0.34)",
    badgeBg: "bg-[#8df542] text-[#082412]",
    alchemyNote: "Silica-rich green sap locks trace minerals inside raw sea salt.",
  },
  {
    icon: Layers,
    zone: "Hwangto Clay Packing",
    turnDir: -1, // turns left into factory workshop
    glow: "rgba(245, 196, 81, 0.34)",
    badgeBg: "bg-[#ffd966] text-[#1a2208]",
    alchemyNote: "Iron-dense red Hwangto clay infuses detoxifying bio-elements under heat.",
  },
  {
    icon: Flame,
    zone: "Pinewood Kilns",
    turnDir: 1, // turns right toward blazing kilns
    glow: "rgba(255, 136, 56, 0.38)",
    badgeBg: "bg-[#ff9b42] text-[#1c1004]",
    alchemyNote: "Repeating 10-hour firings vaporize impurities and sulfur bitter notes.",
  },
  {
    icon: Gem,
    zone: "1,500°C Molten Core",
    turnDir: -1, // turns left into molten purple core
    glow: "rgba(192, 118, 255, 0.38)",
    badgeBg: "bg-[#d09aff] text-[#190a29]",
    alchemyNote: "Pine resin surges heat past 1,350°C to fuse crystal into purple stone.",
  },
  {
    icon: Leaf,
    zone: "Crystal Atelier",
    turnDir: 1, // final right turn into finished salt
    glow: "rgba(134, 240, 148, 0.34)",
    badgeBg: "bg-[#a5f584] text-[#082412]",
    alchemyNote: "Stone ingots are micro-milled into bio-alkaline powder and crystals.",
  },
] as const;

const DRIFTING_LEAVES = [
  { left: "9%", delay: "0s", duration: "14s", scale: "w-6 h-6" },
  { left: "26%", delay: "-4.2s", duration: "17s", scale: "w-5 h-5" },
  { left: "47%", delay: "-7.8s", duration: "13s", scale: "w-7 h-7" },
  { left: "67%", delay: "-2.1s", duration: "18s", scale: "w-5 h-5" },
  { left: "84%", delay: "-9.5s", duration: "15s", scale: "w-6 h-6" },
];

// Normalized scroll centers along p in [0, 1]
const STEP_CENTERS = [0.35, 0.49, 0.63, 0.77, 0.90];
const STEP_HALF_WINDOW = 0.105;

function clamp01(val: number) {
  return Math.min(1, Math.max(0, val));
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/**
 * Single continuous 680vh exploration canvas:
 * Vibrant Bamboo Forest Hero -> Liquid Glass Origin Story ->
 * Backward Camera Turns revealing Steps 1..5 from Forest to Factory ->
 * Seamless handoff to Minimalist Reserve Roasts.
 */
export default function ForestToFactoryJourney() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const forestRef = useRef<HTMLDivElement>(null);
  const forestWarmthRef = useRef<HTMLDivElement>(null);
  const fgLeftRef = useRef<HTMLDivElement>(null);
  const fgRightRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(-1); // -1 = hero/about, 0..4 = step 1..5
  const [alchemyOpenStep, setAlchemyOpenStep] = useState<number | null>(null);

  useEffect(() => {
    let rafId = 0;

    const updateScene = () => {
      const wrap = wrapperRef.current;
      if (!wrap) {
        rafId = 0;
        return;
      }

      const totalScrollable = Math.max(1, wrap.offsetHeight - window.innerHeight);
      const scrolled = Math.max(0, -wrap.getBoundingClientRect().top);
      const p = clamp01(scrolled / totalScrollable);

      // 1. Continuous Backward Camera + Lateral Winding Turns through Forest -> Factory
      if (forestRef.current) {
        // Camera starts zoomed deep down path (1.46) and pulls backwards continuously (to 1.02)
        const baseZoom = 1.46 - p * 0.44;
        // Subtle meandering pan as user explores winding turns left & right
        const meanderX =
          p < 0.25 ? 0 : Math.sin((p - 0.25) * Math.PI * 3.6) * 3.2;
        const meanderY = 24 - p * 44;
        forestRef.current.style.transform = `scale(${baseZoom.toFixed(4)}) translate3d(${meanderX.toFixed(2)}vw, ${meanderY.toFixed(1)}px, 0)`;
      }

      if (forestWarmthRef.current) {
        // Shifts ambiance from vibrant emerald forest -> warm kiln factory glow -> purple heat
        const factoryMix = smoothstep(0.32, 0.72, p);
        forestWarmthRef.current.style.opacity = String(0.18 + factoryMix * 0.56);
      }

      if (fgLeftRef.current) {
        const fgScale = 1.28 - p * 0.34;
        fgLeftRef.current.style.transform = `scale(${fgScale.toFixed(4)}) translate3d(${(-p * 11).toFixed(2)}vw, ${(p * 3).toFixed(2)}vh, 0)`;
      }
      if (fgRightRef.current) {
        const fgScale = 1.28 - p * 0.34;
        fgRightRef.current.style.transform = `scale(${fgScale.toFixed(4)}) translate3d(${(p * 11).toFixed(2)}vw, ${(p * 3).toFixed(2)}vh, 0)`;
      }

      // 2. Hero Content (visible 0 -> 0.14, glides down cleanly)
      if (heroRef.current) {
        const heroOut = smoothstep(0.02, 0.15, p);
        heroRef.current.style.opacity = String(1 - heroOut);
        heroRef.current.style.transform = `translate3d(0, ${(heroOut * 72).toFixed(1)}px, 0)`;
        heroRef.current.style.pointerEvents = heroOut > 0.85 ? "none" : "auto";
      }

      // 3. Origin Story (rises 0.11 -> 0.20, sits at center, turns away left by 0.30)
      if (aboutRef.current) {
        const enter = smoothstep(0.10, 0.20, p);
        const exit = smoothstep(0.24, 0.32, p);
        const vis = enter * (1 - exit);
        const riseY = (1 - enter) * 44 - exit * 28;
        const turnX = -exit * 14;
        const scale = 0.94 + enter * 0.06 - exit * 0.12;

        aboutRef.current.style.opacity = String(vis.toFixed(3));
        aboutRef.current.style.transform = `translate3d(${turnX.toFixed(2)}vw, ${riseY.toFixed(1)}vh, 0) scale(${scale.toFixed(4)})`;
        aboutRef.current.style.pointerEvents = vis > 0.4 ? "auto" : "none";
      }

      // 4. Compass Trail HUD (appears smoothly during Process 0.26 -> 0.98)
      if (hudRef.current) {
        const hudVis = smoothstep(0.25, 0.30, p) * (1 - smoothstep(0.95, 1.0, p));
        hudRef.current.style.opacity = String(hudVis.toFixed(3));
        hudRef.current.style.pointerEvents = hudVis > 0.3 ? "auto" : "none";
      }

      // 5. Continuous Turn-and-Reveal for Steps 1..5
      let closestIdx = -1;
      let closestDist = 999;

      BAMBU_PROCESS_STEPS.forEach((_, idx) => {
        const el = stepRefs.current[idx];
        const center = STEP_CENTERS[idx];
        const dir = STEP_META[idx].turnDir; // +1 right turn, -1 left turn
        const u = (p - center) / STEP_HALF_WINDOW; // -1 entering, 0 center focus, +1 pulling past camera

        if (Math.abs(u) < closestDist && p >= 0.25) {
          closestDist = Math.abs(u);
          closestIdx = idx;
        }

        if (!el) return;

        if (u <= -1.25 || u >= 1.25) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          return;
        }

        // Smooth bell curve opacity peaking cleanly across center focus
        const opacity =
          u < 0
            ? smoothstep(-1.15, -0.35, u)
            : 1 - smoothstep(0.35, 1.15, u);

        // Camera sweeps around a turn when entering (-u), holds centered, then pulls back when exiting (+u)
        const slideX = u < 0 ? dir * -u * 18 : -dir * u * 16;
        const driftY = u < 0 ? -u * 6 : -u * 8;
        const scale = u < 0 ? 0.86 + (1 + u) * 0.14 : 1 - u * 0.18;
        const rotateDeg = u * dir * -2.2;

        el.style.opacity = String(clamp01(opacity).toFixed(3));
        el.style.transform = `translate3d(${slideX.toFixed(2)}vw, ${driftY.toFixed(2)}vh, 0) scale(${clamp01(scale).toFixed(4)}) rotate(${rotateDeg.toFixed(2)}deg)`;
        el.style.pointerEvents = opacity > 0.45 ? "auto" : "none";
      });

      const nextActive = p < 0.26 ? -1 : closestIdx;
      setActiveIndex((prev) => (prev === nextActive ? prev : nextActive));

      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateScene);
    };

    updateScene();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const jumpToStep = (stepIdx: number) => {
    const wrap = wrapperRef.current;
    if (!wrap) return;
    const wrapTop = wrap.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(1, wrap.offsetHeight - window.innerHeight);
    const targetY = wrapTop + STEP_CENTERS[stepIdx] * scrollable;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  return (
    <div
      ref={wrapperRef}
      className="relative h-[680vh] bg-[#082412] text-white"
    >
      {/* Semantic Anchor Markers for /#about-us and /#process navigation */}
      <div
        id="about-us"
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-[16%] h-1 w-1"
      />
      <div
        id="process"
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-[31%] h-1 w-1"
      />

      {/* Full-Screen Sticky Camera Exploration Viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Continuous Vibrant Bamboo Forest Depth Plane */}
        <div
          ref={forestRef}
          className="pointer-events-none absolute inset-0 will-change-transform"
          style={{ transform: "scale(1.46) translate3d(0, 24px, 0)" }}
        >
          <Image
            src="/images/hero-bamboo-grove.webp"
            alt="Vibrant sunlit Korean emerald bamboo forest trail"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center saturate-[1.32] contrast-[1.06] brightness-[1.05]"
          />
        </div>

        {/* Vibrant Botanical Sunbeams */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="animate-sunbeam-sway absolute -top-24 left-[14%] h-[135vh] w-56 origin-top bg-gradient-to-b from-[#fff19e]/42 via-[#8df542]/18 to-transparent blur-2xl" />
          <div
            className="animate-sunbeam-sway absolute -top-20 left-[50%] h-[135vh] w-64 origin-top bg-gradient-to-b from-[#ffe985]/32 via-[#4cd93c]/14 to-transparent blur-3xl"
            style={{ animationDelay: "-4.5s" }}
          />
        </div>

        {/* Continuous Breeze-Drifting Emerald Bamboo Leaves */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {DRIFTING_LEAVES.map((leaf, idx) => (
            <svg
              key={idx}
              viewBox="0 0 48 20"
              className={`animate-hero-leaf absolute top-0 text-[#9cf542]/80 drop-shadow-[0_2px_8px_rgba(8,36,18,0.45)] ${leaf.scale}`}
              style={{
                left: leaf.left,
                animationDelay: leaf.delay,
                animationDuration: leaf.duration,
              }}
            >
              <path
                d="M2,11 C14,2 32,2 46,9 C32,17 14,18 2,11 Z"
                fill="currentColor"
              />
              <path
                d="M4,11 Q24,9 43,9"
                stroke="#1f8f3d"
                strokeWidth="0.9"
                fill="none"
              />
            </svg>
          ))}
        </div>

        {/* Out-of-Focus Foreground Bamboo Depth Framing */}
        <div
          ref={fgLeftRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-48 will-change-transform md:block lg:w-64"
          style={{ transform: "scale(1.28) translate3d(0, 0, 0)" }}
        >
          <BambooStalkDecor
            tone="dark"
            side="left"
            className="absolute -bottom-8 -left-6 h-[80vh] w-full opacity-60 blur-[1.5px]"
          />
        </div>
        <div
          ref={fgRightRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-48 will-change-transform md:block lg:w-64"
          style={{ transform: "scale(1.28) translate3d(0, 0, 0)" }}
        >
          <BambooStalkDecor
            tone="dark"
            side="right"
            className="absolute -bottom-8 -right-6 h-[80vh] w-full opacity-60 blur-[1.5px]"
          />
        </div>

        <SaltCrystalCluster
          tone="dark"
          className="pointer-events-none absolute left-8 top-24 hidden h-16 w-16 opacity-50 md:block"
        />

        {/* Forest-to-Factory Atmospheric Transition Tint */}
        <div
          ref={forestWarmthRef}
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#082412]/70 via-[#0d2c17]/65 to-[#122614]/85 will-change-[opacity]"
          style={{ opacity: 0.18 }}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-[#082412]/80" />

        {/* STAGE 00: FULL-SCREEN VIBRANT HERO */}
        <section className="pointer-events-none absolute inset-0 flex flex-col justify-end">
          <div
            ref={heroRef}
            className="pointer-events-auto mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-5 px-5 pb-20 pt-24 will-change-[transform,opacity] sm:gap-6 sm:px-10 sm:pb-20 sm:pt-28 md:flex-row md:items-end"
          >
            <div className="max-w-2xl space-y-4">
              <span className="apple-liquid-glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#f8f6eb]">
                <span className="h-2 w-2 rounded-full bg-[#8df542] shadow-[0_0_10px_#8df542]" />
                Damyang Groves &amp; West Sea
              </span>

              <h1 className="text-4xl font-semibold leading-[1.04] tracking-[-0.02em] text-white drop-shadow-[0_4px_28px_rgba(4,20,10,0.5)] sm:text-5xl lg:text-[4rem]">
                Where Wild Bamboo
                <br />
                Purifies Ancient Sea Salt
              </h1>

              <p className="max-w-xl text-sm leading-relaxed text-[#ecf7dc] sm:text-base">
                Scroll backwards through vibrant bamboo groves—turning down the
                trail straight into our traditional clay-sealing workshop and
                1,500°C pinewood kilns.
              </p>
            </div>

            <div className="flex flex-col items-start gap-3.5 md:items-end">
              <Link
                href="/shop"
                className="group inline-flex items-center gap-3 rounded-full bg-[#8df542] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#082412] shadow-[0_14px_34px_rgba(141,245,66,0.34)] transition-all hover:scale-[1.03] hover:bg-[#b5ff73] sm:px-7"
              >
                <span>Explore Collection</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#082412] text-[#8df542] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>

              <span className="apple-liquid-glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#f8f6eb]">
                <span>Scroll to explore the forest</span>
                <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#8df542]" />
              </span>
            </div>
          </div>
        </section>

        {/* STAGE 01: LIQUID GLASS ORIGIN STORY */}
        <section className="pointer-events-none absolute inset-0 flex items-center">
          <div
            ref={aboutRef}
            className="mx-auto w-full max-w-4xl px-5 will-change-[transform,opacity] sm:px-10"
            style={{ opacity: 0, transform: "translate3d(0, 40vh, 0)" }}
          >
            <div className="apple-liquid-glass rounded-[32px] p-6 sm:p-11">
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.24em] text-[#8df542]">
                <span>01</span>
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#ffd966]" />
                <span>Origin Story</span>
              </div>

              <p className="mt-4 text-lg font-normal leading-[1.36] tracking-tight text-white sm:text-3xl lg:text-[2.2rem]">
                Welcome to Bamu, where sunlit wild bamboo meets mineral sea
                salt. Keep scrolling as we turn off the forest path straight
                into every step of harvesting, clay-sealing, and roaring
                pinewood alchemy.
              </p>

              <div className="mt-6 flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ffd966]">
                <Compass className="h-4 w-4 animate-spin" style={{ animationDuration: "14s" }} />
                <span>Entering the 5-stage bamboo salt trail</span>
              </div>
            </div>
          </div>
        </section>

        {/* STAGE 02: COMPACT TRAIL COMPASS HUD (Responsive Desktop + Mobile) */}
        {/* STAGE 02: COMPACT TRAIL COMPASS HUD (Responsive Desktop + Mobile, with Prev/Next controls) */}
        <div
          ref={hudRef}
          className="pointer-events-none absolute left-0 right-0 top-[4.5rem] z-30 flex justify-center px-3 will-change-opacity sm:top-[5.25rem] sm:px-4"
          style={{ opacity: 0 }}
        >
          <div className="apple-liquid-glass inline-flex flex-wrap items-center justify-center gap-1 rounded-full px-2 py-1 sm:gap-1.5 sm:px-3 sm:py-1.5">
            <button
              type="button"
              onClick={() => jumpToStep(Math.max(0, activeIndex - 1))}
              disabled={activeIndex <= 0}
              aria-label="Previous process stage"
              className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/15 hover:text-white disabled:cursor-not-allowed disabled:opacity-30 sm:h-7 sm:w-7"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>

            {BAMBU_PROCESS_STEPS.map((s, idx) => {
              const active = activeIndex === idx;
              return (
                <button
                  key={s.step}
                  type="button"
                  onClick={() => jumpToStep(idx)}
                  className={`cursor-pointer rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-wider transition-all sm:px-3 sm:text-[11px] ${
                    active
                      ? `${STEP_META[idx].badgeBg} shadow-sm`
                      : "text-white/80 hover:bg-white/15 hover:text-white"
                  }`}
                >
                  <span className="sm:hidden">{s.step}</span>
                  <span className="hidden sm:inline">
                    {s.step} &bull; {s.title}
                  </span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() =>
                jumpToStep(
                  Math.min(BAMBU_PROCESS_STEPS.length - 1, Math.max(0, activeIndex + 1))
                )
              }
              disabled={activeIndex >= BAMBU_PROCESS_STEPS.length - 1}
              aria-label="Next process stage"
              className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/15 hover:text-white disabled:cursor-not-allowed disabled:opacity-30 sm:h-7 sm:w-7"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* STAGE 02: CONTINUOUS TURNING PROCESS CARDS (STEPS 1..5 OVER SAME FOREST->FACTORY WORLD) */}
        {BAMBU_PROCESS_STEPS.map((item, idx) => {
          const meta = STEP_META[idx];
          const Icon = meta.icon;
          const isPhotoLeft = idx % 2 === 0;
          const showingAlchemy = alchemyOpenStep === idx;

          return (
            <div
              key={item.step}
              ref={(el) => {
                stepRefs.current[idx] = el;
              }}
              className="pointer-events-none absolute inset-0 flex items-start justify-center px-5 pb-20 pt-[7.5rem] will-change-[transform,opacity] sm:items-center sm:px-10 sm:pb-16 sm:pt-36"
              style={{ opacity: 0 }}
            >
              {/* Atmospheric Glow Behind Active Process Stage */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[420px] w-[720px] max-w-[90vw] rounded-full blur-3xl"
                style={{
                  background: `radial-gradient(circle, ${meta.glow} 0%, rgba(8,36,18,0) 70%)`,
                }}
              />

              <div className="relative mx-auto grid w-full max-w-[354px] items-center gap-3 sm:max-w-xl sm:gap-7 lg:max-w-6xl lg:grid-cols-12 lg:gap-8">
                {/* Step Narrative Card (Liquid Glass) — min-w-0 prevents wide pill expansion in CSS Grid */}
                <div
                  className={`order-2 min-w-0 lg:col-span-5 ${
                    isPhotoLeft ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="apple-liquid-glass min-w-0 overflow-hidden rounded-[22px] p-4 sm:rounded-[28px] sm:p-8">
                    <div className="flex min-w-0 items-center justify-between gap-2">
                      <span
                        className={`inline-flex max-w-full min-w-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider sm:px-3 sm:py-1 sm:text-[11px] ${meta.badgeBg}`}
                      >
                        <Icon className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
                        <span className="truncate">
                          Step {item.step} &bull; {meta.zone}
                        </span>
                      </span>
                    </div>

                    <h2 className="mt-2.5 text-xl font-semibold leading-tight tracking-tight text-white sm:mt-4 sm:text-4xl">
                      {item.title}
                    </h2>

                    <p className="mt-1 text-xs font-semibold tracking-wide text-[#9cf542] sm:mt-1.5 sm:text-sm">
                      {item.subtitle}
                    </p>

                    <p className="mt-2 text-[13px] leading-snug text-[#ecf7dc]/95 sm:mt-3 sm:text-base sm:leading-relaxed">
                      {showingAlchemy ? meta.alchemyNote : item.description}
                    </p>

                    <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-white/15 pt-2 sm:mt-4 sm:pt-3">
                      <span className="min-w-0 truncate text-[10px] font-medium uppercase tracking-widest text-[#ffd966] sm:text-[11px]">
                        {item.meta}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setAlchemyOpenStep(showingAlchemy ? null : idx)
                        }
                        className="shrink-0 cursor-pointer rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white transition-colors hover:bg-white/20"
                      >
                        {showingAlchemy ? "Story" : "Alchemy"}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Live Stage Documentary Photograph — min-w-0 ensures symmetric mobile card margins */}
                <div
                  className={`order-1 min-w-0 lg:col-span-7 ${
                    isPhotoLeft ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="apple-liquid-glass min-w-0 overflow-hidden rounded-[22px] p-1.5 shadow-[0_28px_72px_rgba(0,0,0,0.45)] sm:rounded-[28px] sm:p-2.5">
                    <div className="relative h-[22vh] min-h-[145px] max-h-[195px] w-full overflow-hidden rounded-[16px] bg-[#082412] sm:aspect-[16/10] sm:h-auto sm:max-h-none sm:min-h-0 sm:rounded-[20px]">
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 95vw, 55vw"
                        className="object-cover"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#082412]/45 via-transparent to-transparent" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
