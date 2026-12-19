"use client";

import { useState, useSyncExternalStore } from "react";
import {
  FIRST_VISIT_ONLY_LOADER,
  INTRO_EVENT,
  INTRO_STORAGE_KEY,
} from "@/lib/introConfig";
import BambooLoadingScreen from "./BambooLoadingScreen";
import FaqSection from "./FaqSection";
import ForestToFactoryJourney from "./ForestToFactoryJourney";
import GalleryWallSection from "./GalleryWallSection";
import HeroNavbar from "./HeroNavbar";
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

export default function HomeExperience() {
  const introStage = useSyncExternalStore(
    subscribeIntroStage,
    getIntroStageSnapshot,
    getIntroStageServerSnapshot
  );
  const [replayKey, setReplayKey] = useState(0);

  const showLoader = introStage !== "done";
  const revealed = introStage !== "pending";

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
        className={`site-main-shell relative min-h-screen bg-[#0e341c] text-white transition-opacity duration-700 ease-out ${
          revealed ? "opacity-100" : "opacity-0"
        }`}
      >
        <HeroNavbar onReplayIntro={handleReplay} />

        {/* Foreground Curtain Wrapper (z-10) ending cleanly at FAQs to reveal Footer behind */}
        <div className="relative z-10 bg-[#fcfbf5] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
          {/* Unified Forest-to-Factory Exploration Journey: Hero -> Origin Story -> 5 Turning Process Stages */}
          <ForestToFactoryJourney />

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
