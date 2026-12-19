import type { RefObject } from "react";
import Image from "next/image";
import { BambooStalkDecor, SaltCrystalCluster } from "./BambooSaltMotifs";

interface BambooForestHeroBackdropProps {
  forestLayerRef: RefObject<HTMLDivElement | null>;
  dimLayerRef: RefObject<HTMLDivElement | null>;
}

const DRIFTING_LEAVES = [
  { left: "8%", delay: "0s", duration: "15s", scale: "w-7 h-7" },
  { left: "24%", delay: "-4.5s", duration: "18s", scale: "w-5 h-5" },
  { left: "44%", delay: "-8s", duration: "14s", scale: "w-8 h-8" },
  { left: "63%", delay: "-2.2s", duration: "19s", scale: "w-6 h-6" },
  { left: "78%", delay: "-11s", duration: "16s", scale: "w-5 h-5" },
  { left: "88%", delay: "-6.5s", duration: "17s", scale: "w-7 h-7" },
];

/**
 * Animated sunlit Bamboo Forest canvas replacing video hero:
 * parallax forest backdrop, slanting golden sunbeams, drifting bamboo leaves,
 * salt crystal motes, and a seamless #09160d canopy transition into Process.
 */
export default function BambooForestHeroBackdrop({
  forestLayerRef,
  dimLayerRef,
}: BambooForestHeroBackdropProps) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#09160d]">
      {/* Scroll-Parallax Forest Photography Layer */}
      <div
        ref={forestLayerRef}
        className="absolute inset-0 will-change-transform"
        style={{ transform: "scale(1.04) translate3d(0, 0, 0)" }}
      >
        <Image
          src="/images/forest-backdrop.webp"
          alt="Sunbeams filtering through wild three-year emerald bamboo forest"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Volumetric Sunbeam Rays Filtering Through Canopy */}
      <div
        aria-hidden="true"
        className="animate-sunbeam-sway absolute -top-24 left-[14%] h-[135vh] w-48 origin-top bg-gradient-to-b from-[#f6efcb]/35 via-[#cbe970]/12 to-transparent blur-2xl"
      />
      <div
        aria-hidden="true"
        className="animate-sunbeam-sway absolute -top-20 left-[46%] h-[135vh] w-64 origin-top bg-gradient-to-b from-[#f6efcb]/28 via-[#e8cd8b]/10 to-transparent blur-3xl"
        style={{ animationDelay: "-4.5s" }}
      />

      {/* Lightweight Breeze-Driven Bamboo Leaves */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        {DRIFTING_LEAVES.map((leaf, idx) => (
          <svg
            key={idx}
            viewBox="0 0 48 20"
            className={`animate-hero-leaf absolute top-0 text-[#cbe970]/75 drop-shadow-[0_2px_6px_rgba(9,22,13,0.45)] ${leaf.scale}`}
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
              stroke="#4c881c"
              strokeWidth="0.9"
              fill="none"
            />
          </svg>
        ))}
      </div>

      {/* Foreground Bamboo Culm Silhouettes & Drifting Salt Crystals */}
      <BambooStalkDecor
        tone="dark"
        side="right"
        className="absolute -bottom-8 right-0 hidden h-80 w-56 opacity-35 md:block"
      />
      <BambooStalkDecor
        tone="dark"
        side="left"
        className="absolute -bottom-12 -left-6 hidden h-72 w-48 opacity-25 lg:block"
      />
      <SaltCrystalCluster
        tone="dark"
        className="absolute left-8 top-24 hidden h-20 w-20 opacity-50 md:block"
      />
      <SaltCrystalCluster
        tone="dark"
        className="absolute right-12 top-32 hidden h-16 w-16 opacity-35 lg:block"
      />

      {/* Top/Bottom Contrast Scrim + Seamless #09160d Floor Blend */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#09160d]/60 via-[#09160d]/15 to-[#09160d]" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-b from-transparent via-[#09160d]/85 to-[#09160d]" />

      {/* Scroll-Driven Forest Deepening Layer into #09160d */}
      <div
        ref={dimLayerRef}
        className="absolute inset-0 bg-[#09160d] will-change-[opacity]"
        style={{ opacity: 0.16 }}
      />
    </div>
  );
}
