"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import {
  FIRST_VISIT_ONLY_LOADER,
  INTRO_EVENT,
  INTRO_STORAGE_KEY,
} from "@/lib/introConfig";
import BambooForestHeroBackdrop from "./BambooForestHeroBackdrop";
import BambooLoadingScreen from "./BambooLoadingScreen";
import FaqSection from "./FaqSection";
import GalleryWallSection from "./GalleryWallSection";
import HeroNavbar from "./HeroNavbar";
import ProcessJourneySection from "./ProcessJourneySection";
import ProductShowcaseSection from "./ProductShowcaseSection";
import RevealFooter from "./RevealFooter";
import ReviewsSection from "./ReviewsSection";

type IntroStage = "pending" | "revealing" | "done";

function subscribeIntroStage(callback: () => void) {
  window.addEventListener(INTRO_EVENT, callback);
  return () => {
    window.removeEventListener(INTRO_EVENT, callback);
  };
}

function getIntroStageSnapshot(): IntroStage {
  const val = document.documentElement.dataset.introPending;
  if (val === "1") return "pending";
  if (val === "revealing") return "revealing";
  return "done";
}

function getIntroStageServerSnapshot(): IntroStage {
  return "done";
}

function clamp01(val: number) {
  return Math.min(1, Math.max(0, val));
}

export default function HomeExperience() {
  const introStage = useSyncExternalStore(
    subscribeIntroStage,
    getIntroStageSnapshot,
    getIntroStageServerSnapshot
  );
  const [replayKey, setReplayKey] = useState(0);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const forestLayerRef = useRef<HTMLDivElement>(null);
  const dimLayerRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const aboutContentRef = useRef<HTMLDivElement>(null);

  const showLoader = introStage !== "done";
  const revealed = introStage !== "pending";

  // Seamless Bamboo Journey choreography:
  // 1. Forest backdrop gently zooms/deepens as user enters the grove (0 -> 1.0)
  // 2. Hero headline & button glide downward and fade out (0 -> 0.34)
  // 3. About Us story rises smoothly from below screen (0.35 -> 0.72) and anchors at center,
  //    then flows seamlessly into the Process section on matching #09160d canvas
  useEffect(() => {
    let rafId = 0;

    const updateOnScroll = () => {
      const container = scrollContainerRef.current;
      const forestEl = forestLayerRef.current;
      const dimLayer = dimLayerRef.current;
      const heroEl = heroContentRef.current;
      const aboutEl = aboutContentRef.current;

      if (container && dimLayer && heroEl && aboutEl) {
        const scrollable = Math.max(
          1,
          container.offsetHeight - window.innerHeight
        );
        const rect = container.getBoundingClientRect();
        const scrolledPastTop = Math.max(0, -rect.top);
        const p = clamp01(scrolledPastTop / scrollable);

        // Gentle parallax depth inside bamboo canopy
        if (forestEl) {
          const scale = 1.04 + p * 0.08;
          const shiftY = -p * 34;
          forestEl.style.transform = `scale(${scale.toFixed(4)}) translate3d(0, ${shiftY.toFixed(1)}px, 0)`;
        }

        // Smoothly darken forest into #09160d Process backdrop
        dimLayer.style.opacity = String(0.16 + p * 0.74);

        // Hero transitions down & fades out completely before About Us enters
        const heroOut = clamp01(p / 0.34);
        const heroEase = heroOut * heroOut * (3 - 2 * heroOut);
        heroEl.style.opacity = String(1 - heroEase);
        heroEl.style.transform = `translate3d(0, ${heroEase * 88}px, 0)`;
        heroEl.style.pointerEvents = heroEase > 0.85 ? "none" : "auto";

        // About Us travels from below the screen (100vh) to center (0vh) smoothly
        const aboutIn = clamp01((p - 0.35) / 0.38);
        const aboutEase = aboutIn * (2 - aboutIn);
        aboutEl.style.opacity = "1";
        aboutEl.style.transform = `translate3d(0, ${(1 - aboutEase) * 100}vh, 0)`;
        aboutEl.style.pointerEvents = aboutEase > 0.35 ? "auto" : "none";
      }

      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateOnScroll);
      }
    };

    updateOnScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleRevealStart = () => {
    if (FIRST_VISIT_ONLY_LOADER) {
      try {
        localStorage.setItem(INTRO_STORAGE_KEY, "1");
      } catch {
        // Ignore storage restrictions
      }
    }
    document.documentElement.dataset.introPending = "revealing";
    window.dispatchEvent(new Event(INTRO_EVENT));
  };

  const handleComplete = () => {
    delete document.documentElement.dataset.introPending;
    window.dispatchEvent(new Event(INTRO_EVENT));
  };

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    document.documentElement.dataset.introPending = "1";
    setReplayKey((prev) => prev + 1);
    window.dispatchEvent(new Event(INTRO_EVENT));
  };

  return (
    <>
      {showLoader && (
        <BambooLoadingScreen
          key={replayKey}
          onRevealStart={handleRevealStart}
          onComplete={handleComplete}
        />
      )}

      <div
        className={`site-main-shell relative min-h-screen bg-[#2f3e2b] text-white transition-opacity duration-700 ease-out ${
          revealed ? "opacity-100" : "opacity-0"
        }`}
      >
        <HeroNavbar onReplayIntro={handleReplay} />

        {/* Foreground Curtain Wrapper (z-10) ending cleanly at FAQs to reveal Footer behind */}
        <div className="relative z-10 bg-[#faf8ef] shadow-[0_24px_60px_rgba(0,0,0,0.4)]">
          {/* Seamless 300vh Bamboo Forest Hero -> About Us Stage fading cleanly into #09160d */}
          <div ref={scrollContainerRef} className="relative h-[300vh] bg-[#09160d]">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
              <BambooForestHeroBackdrop
                forestLayerRef={forestLayerRef}
                dimLayerRef={dimLayerRef}
              />

              {/* Stage 00: Bamboo Forest Hero */}
              <section className="pointer-events-none absolute inset-0 flex flex-col justify-end">
                <div
                  ref={heroContentRef}
                  className="pointer-events-auto mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-8 px-6 pb-20 pt-28 will-change-[transform,opacity] sm:px-10 sm:pb-24 md:flex-row md:items-end"
                >
                  <div className="max-w-2xl space-y-4">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#cbe970]/30 bg-[#09160d]/65 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#cbe970] backdrop-blur-sm">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#e8cd8b]" />
                      Damyang Groves &amp; West Sea
                    </span>

                    <h1 className="text-4xl font-medium leading-[1.06] tracking-tight text-[#f7f3da] drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] sm:text-5xl lg:text-[3.85rem]">
                      Where Wild Bamboo
                      <br />
                      Purifies Ancient Sea Salt
                    </h1>

                    <p className="max-w-xl text-sm leading-relaxed text-[#dce5d0] sm:text-base">
                      Follow our salt&apos;s journey from misted three-year
                      bamboo forests through pinewood kilns up to 1,500°C.
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-4 md:items-end">
                    <Link
                      href="/shop"
                      className="group inline-flex w-fit items-stretch shadow-2xl"
                    >
                      <span className="flex items-center bg-[#f6efcb] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#0c1907] transition-colors group-hover:bg-white sm:px-7">
                        Explore Collection
                      </span>
                      <span className="flex items-center justify-center border border-l-0 border-[#f6efcb]/40 bg-[#09160d]/90 px-4 py-4 text-[#f6efcb] backdrop-blur-xs transition-colors group-hover:bg-[#193310]">
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </Link>

                    <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#cbe970]/85">
                      <span>Scroll to begin the journey</span>
                      <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
                    </span>
                  </div>
                </div>
              </section>

              {/* Stage 01: About Us (rises from below into canopy center, bridging straight to Process) */}
              <section
                id="about-us"
                className="pointer-events-none absolute inset-0 flex items-center"
              >
                <div
                  ref={aboutContentRef}
                  className="mx-auto w-full max-w-5xl px-6 will-change-transform sm:px-10"
                  style={{ opacity: 1, transform: "translate3d(0, 100vh, 0)" }}
                >
                  <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.24em] text-[#cbe970]">
                    <span>01</span>
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#e8cd8b]" />
                    <span>Origin Story</span>
                  </div>

                  <p className="mt-6 text-2xl font-normal leading-[1.24] tracking-tight text-[#f7f3da] sm:text-4xl lg:text-[2.65rem]">
                    Welcome to Bamu, where ancient Korean alchemy meets wild
                    emerald bamboo. Sun-dried West Sea salt is sealed inside
                    mature bamboo, capped with mineral clay, and roasted up to
                    twelve times over roaring pinewood fire until pure alkaline
                    vitality emerges.
                  </p>

                  {/* Visual thread continuing smoothly downward toward 02 • Process */}
                  <div
                    aria-hidden="true"
                    className="mt-10 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#d7b56d]/85"
                  >
                    <span className="inline-block h-8 w-px border-l border-dashed border-[#d7b56d]/60" />
                    <span>Continue down the kiln trail</span>
                  </div>
                </div>
              </section>
            </div>
          </div>

          {/* Section 3: The 9X Bamboo Salt Process Journey */}
          <ProcessJourneySection />

          {/* Section 4: Bamboo Salt Products Hierarchy (6X, 12X Royal Center, 9X) */}
          <ProductShowcaseSection />

          {/* Section 5: Retail & Bulk Customer Reviews + Verified Submission */}
          <ReviewsSection />

          {/* Section 6: Living Bamboo & Fire Gallery */}
          <GalleryWallSection />

          {/* Section 7: Frequently Asked Questions */}
          <FaqSection />
        </div>

        {/* Section 7: Curtain-Reveal Footer sitting behind homepage */}
        <RevealFooter />
      </div>
    </>
  );
}
