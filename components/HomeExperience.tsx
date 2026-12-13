"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  FIRST_VISIT_ONLY_LOADER,
  INTRO_EVENT,
  INTRO_STORAGE_KEY,
} from "@/lib/introConfig";
import BambooLoadingScreen from "./BambooLoadingScreen";
import { BambooStalkDecor, SaltCrystalCluster } from "./BambooSaltMotifs";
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
  const dimLayerRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const aboutContentRef = useRef<HTMLDivElement>(null);

  const showLoader = introStage !== "done";
  const revealed = introStage !== "pending";

  // Scroll choreography:
  // 1. Hero headline & button fade out while transitioning downward (0 -> 0.35)
  // 2. Once Hero is out of screen, About Us scrolls up physically from below the
  //    screen (100vh -> 0vh, full opacity, no fade-in) and sticks at center (0.76 -> 1.0)
  // 3. Furnace video darkens smoothly for legibility
  useEffect(() => {
    let rafId = 0;

    const updateOnScroll = () => {
      const container = scrollContainerRef.current;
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

        // Darken furnace video smoothly
        dimLayer.style.opacity = String(0.18 + p * 0.48);

        // Hero transitions down & fades out completely before About Us enters
        const heroOut = clamp01(p / 0.35);
        const heroEase = heroOut * heroOut * (3 - 2 * heroOut);
        heroEl.style.opacity = String(1 - heroEase);
        heroEl.style.transform = `translate3d(0, ${heroEase * 96}px, 0)`;
        heroEl.style.pointerEvents = heroEase > 0.85 ? "none" : "auto";

        // About Us travels from below the screen (100vh) to center (0vh) and sticks
        const aboutIn = clamp01((p - 0.36) / 0.40);
        aboutEl.style.opacity = "1";
        aboutEl.style.transform = `translate3d(0, ${(1 - aboutIn) * 100}vh, 0)`;
        aboutEl.style.pointerEvents = aboutIn > 0.35 ? "auto" : "none";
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
        <div className="relative z-10 bg-[#faf8f0] shadow-[0_24px_60px_rgba(0,0,0,0.4)]">
          {/* 310vh Scroll Stage for calm, unhurried Hero -> About transition */}
          <div ref={scrollContainerRef} className="relative h-[310vh] bg-[#0c0805]">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
              {/* Looping Furnace Background Video */}
              <video
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                poster="/images/furnace-poster.webp"
                className="h-full w-full object-cover"
              >
                <source src="/videos/furnace-loop.mp4" type="video/mp4" />
              </video>

              {/* Subtle top/bottom gradient scrim & floating mineral crystals */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/70" />
              <BambooStalkDecor
                tone="dark"
                side="right"
                className="pointer-events-none absolute -bottom-10 right-2 hidden h-72 w-48 opacity-25 md:block"
              />
              <SaltCrystalCluster
                tone="dark"
                className="pointer-events-none absolute left-8 top-24 hidden h-20 w-20 opacity-45 md:block"
              />

              {/* Scroll-driven darkening layer */}
              <div
                ref={dimLayerRef}
                className="pointer-events-none absolute inset-0 bg-[#080905] will-change-[opacity]"
                style={{ opacity: 0.18 }}
              />

              {/* Section 1: Hero (fades out by transitioning downward on scroll) */}
              <section className="pointer-events-none absolute inset-0 flex flex-col justify-end">
                <div
                  ref={heroContentRef}
                  className="pointer-events-auto mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-8 px-6 pb-24 pt-28 will-change-[transform,opacity] sm:px-10 sm:pb-24 md:flex-row md:items-end"
                >
                  <h1 className="max-w-2xl text-4xl font-medium leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.75rem]">
                    Where Sacred Fire
                    <br />
                    Purifies Wild Bamboo
                  </h1>

                  <Link
                    href="/shop"
                    className="group inline-flex w-fit items-stretch shadow-2xl"
                  >
                    <span className="flex items-center bg-[#f6efcb] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#0c1907] transition-colors group-hover:bg-white sm:px-7">
                      Explore Collection
                    </span>
                    <span className="flex items-center justify-center border border-l-0 border-[#f6efcb]/40 bg-[#0c1907]/85 px-4 py-4 text-[#f6efcb] backdrop-blur-xs transition-colors group-hover:bg-[#193310]">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                </div>
              </section>

              {/* Section 2: About Us (scrolls up from below screen to center, then sticks) */}
              <section
                id="about-us"
                className="pointer-events-none absolute inset-0 flex items-center"
              >
                <div
                  ref={aboutContentRef}
                  className="mx-auto w-full max-w-5xl px-6 will-change-transform sm:px-10"
                  style={{ opacity: 1, transform: "translate3d(0, 100vh, 0)" }}
                >
                  <div className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.22em] text-white/90">
                    <span className="inline-block h-2 w-2 rounded-full bg-white" />
                    <span>About Us</span>
                  </div>

                  <p className="mt-6 text-2xl font-normal leading-[1.24] tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
                    Welcome to Bamu, where ancient Korean alchemy meets wild
                    emerald bamboo. Sun-dried West Sea salt is sealed inside
                    mature bamboo, capped with mineral clay, and roasted up to
                    nine times over roaring pinewood fire until pure alkaline
                    vitality emerges.
                  </p>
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
