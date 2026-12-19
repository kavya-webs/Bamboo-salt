import type { RefObject } from "react";
import Image from "next/image";
import { BambooStalkDecor, SaltCrystalCluster } from "./BambooSaltMotifs";

interface BambooForestHeroBackdropProps {
  forestLayerRef: RefObject<HTMLDivElement | null>;
  beamsRef: RefObject<HTMLDivElement | null>;
  fgLeftRef: RefObject<HTMLDivElement | null>;
  fgRightRef: RefObject<HTMLDivElement | null>;
  dimLayerRef: RefObject<HTMLDivElement | null>;
}

const DRIFTING_LEAVES = [
  { left: "10%", delay: "0s", duration: "15s", scale: "w-6 h-6" },
  { left: "26%", delay: "-4.5s", duration: "18s", scale: "w-4 h-4" },
  { left: "46%", delay: "-8s", duration: "14s", scale: "w-7 h-7" },
  { left: "66%", delay: "-2.2s", duration: "19s", scale: "w-5 h-5" },
  { left: "82%", delay: "-11s", duration: "16s", scale: "w-5 h-5" },
];

/**
 * Full-screen photorealistic Damyang Bamboo Forest with multi-plane reverse dolly
 * motion (camera moves backwards on scroll), sunbeams, and drifting leaves.
 */
export default function BambooForestHeroBackdrop({
  forestLayerRef,
  beamsRef,
  fgLeftRef,
  fgRightRef,
  dimLayerRef,
}: BambooForestHeroBackdropProps) {
  return (
    <div className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden bg-[#09160d]">
      {/* Back Plane: Full-Screen Ultra-Realistic Bamboo Grove (Reverse Zoom 1.42 -> 1.0) */}
      <div
        ref={forestLayerRef}
        className="absolute inset-0 will-change-transform"
        style={{ transform: "scale(1.42) translate3d(0, 26px, 0)" }}
      >
        <Image
          src="/images/hero-bamboo-grove.webp"
          alt="Full-screen realistic dawn light deep inside a wild Korean bamboo forest"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Mid Plane: Volumetric Morning Sunbeams */}
      <div
        ref={beamsRef}
        aria-hidden="true"
        className="absolute inset-0 will-change-transform"
        style={{ transform: "scale(1.22)" }}
      >
        <div className="animate-sunbeam-sway absolute -top-24 left-[18%] h-[135vh] w-52 origin-top bg-gradient-to-b from-[#f6efcb]/34 via-[#cbe970]/12 to-transparent blur-2xl" />
        <div
          className="animate-sunbeam-sway absolute -top-20 left-[48%] h-[135vh] w-64 origin-top bg-gradient-to-b from-[#f6efcb]/24 via-[#e8cd8b]/10 to-transparent blur-3xl"
          style={{ animationDelay: "-4.5s" }}
        />
      </div>

      {/* Gentle Breeze-Driven Falling Leaves */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        {DRIFTING_LEAVES.map((leaf, idx) => (
          <svg
            key={idx}
            viewBox="0 0 48 20"
            className={`animate-hero-leaf absolute top-0 text-[#cbe970]/70 drop-shadow-[0_2px_6px_rgba(9,22,13,0.4)] ${leaf.scale}`}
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

      {/* Foreground Bokeh Depth Culms (widen & recede outwards as camera pulls backwards) */}
      <div
        ref={fgLeftRef}
        aria-hidden="true"
        className="absolute inset-y-0 left-0 hidden w-44 will-change-transform md:block lg:w-64"
        style={{ transform: "scale(1.24) translate3d(0, 0, 0)" }}
      >
        <BambooStalkDecor
          tone="dark"
          side="left"
          className="absolute -bottom-8 -left-6 h-[78vh] w-full opacity-55 blur-[1.5px]"
        />
      </div>

      <div
        ref={fgRightRef}
        aria-hidden="true"
        className="absolute inset-y-0 right-0 hidden w-44 will-change-transform md:block lg:w-64"
        style={{ transform: "scale(1.24) translate3d(0, 0, 0)" }}
      >
        <BambooStalkDecor
          tone="dark"
          side="right"
          className="absolute -bottom-8 -right-6 h-[78vh] w-full opacity-55 blur-[1.5px]"
        />
      </div>

      <SaltCrystalCluster
        tone="dark"
        className="absolute left-8 top-24 hidden h-16 w-16 opacity-40 md:block"
      />

      {/* Top/Bottom Atmospheric Scrim + Seamless #09160d Floor Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#09160d]/55 via-transparent to-[#09160d]/90" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-b from-transparent via-[#09160d]/85 to-[#09160d]" />

      {/* Scroll-Driven Canopy Deepening Layer into #09160d */}
      <div
        ref={dimLayerRef}
        className="absolute inset-0 bg-[#09160d] will-change-[opacity]"
        style={{ opacity: 0.14 }}
      />
    </div>
  );
}
