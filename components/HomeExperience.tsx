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
import HeroNavbar from "./HeroNavbar";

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

export default function HomeExperience() {
  const introStage = useSyncExternalStore(
    subscribeIntroStage,
    getIntroStageSnapshot,
    getIntroStageServerSnapshot
  );
  const [replayKey, setReplayKey] = useState(0);
  const dimLayerRef = useRef<HTMLDivElement>(null);

  const showLoader = introStage !== "done";
  const revealed = introStage !== "pending";

  // Smoothly darken the pinned furnace video as user scrolls from Hero into About Us
  useEffect(() => {
    let rafId = 0;
    const updateDim = () => {
      if (dimLayerRef.current) {
        const vh = window.innerHeight || 800;
        const progress = Math.min(1, Math.max(0, window.scrollY / (vh * 0.85)));
        dimLayerRef.current.style.opacity = String(0.18 + progress * 0.46);
      }
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateDim);
      }
    };

    updateDim();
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
    window.scrollTo({ top: 0 });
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
        className={`site-main-shell relative min-h-screen bg-[#0c0805] text-white transition-all duration-700 ease-out ${
          revealed ? "opacity-100" : "opacity-0 scale-[0.97]"
        }`}
      >
        <HeroNavbar onReplayIntro={handleReplay} />

        {/* Shared Sticky Looping Furnace Video + Scrolling Foreground Sections */}
        <div className="relative">
          {/* Sticky Fullscreen Video Backdrop */}
          <div className="sticky top-0 h-screen w-full overflow-hidden">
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

            {/* Subtle top/bottom gradient scrim for legibility */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/70" />

            {/* Scroll-driven darkening layer as About Us glides over the fire */}
            <div
              ref={dimLayerRef}
              className="pointer-events-none absolute inset-0 bg-[#080905] will-change-[opacity]"
              style={{ opacity: 0.18 }}
            />
          </div>

          {/* Foreground Sections scrolling over the pinned furnace video */}
          <div className="relative z-10 -mt-[100vh]">
            {/* Section 1: Hero */}
            <section className="flex min-h-screen flex-col justify-end">
              <div className="mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-8 px-6 pb-24 pt-28 sm:px-10 sm:pb-24 md:flex-row md:items-end">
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

            {/* Section 2: About Us (moves up over the looping furnace video) */}
            <section
              id="about-us"
              className="flex min-h-screen items-center py-24"
            >
              <div className="mx-auto w-full max-w-5xl px-6 sm:px-10">
                <div className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.22em] text-white/90">
                  <span className="inline-block h-2 w-2 rounded-full bg-white" />
                  <span>About Us</span>
                </div>

                <p className="mt-6 text-2xl font-normal leading-[1.24] tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
                  Welcome to Bam, where ancient Korean alchemy meets wild
                  emerald bamboo. Sun-dried West Sea salt is sealed inside
                  mature bamboo, capped with mineral clay, and roasted up to
                  nine times over roaring pinewood fire until pure alkaline
                  vitality emerges.
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
