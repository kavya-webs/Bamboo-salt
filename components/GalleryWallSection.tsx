"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const TOP_STRIP_IMAGES = [
  {
    src: "/images/forest-backdrop.webp",
    alt: "Sunlit emerald bamboo forest canopy",
  },
  {
    src: "/images/process-01-harvest.webp",
    alt: "Sun-dried sea salt crystals and mature bamboo culms",
  },
  {
    src: "/images/process-02-pack.webp",
    alt: "Bamboo cylinders packed with sea salt and red Hwangto clay",
  },
  {
    src: "/images/craft-kiln.webp",
    alt: "Traditional pinewood kiln roasting bamboo trunks",
  },
  {
    src: "/images/process-04-molten.webp",
    alt: "Molten purple bamboo salt flowing from furnace",
  },
];

const BOTTOM_STRIP_IMAGES = [
  {
    src: "/images/process-05-grade.webp",
    alt: "Purple bamboo salt stone, granules, and fine powder",
  },
  {
    src: "/images/product-3x.webp",
    alt: "3X Roasted Bamboo Salt jar in bamboo forest",
  },
  {
    src: "/images/product-6x.webp",
    alt: "6X Roasted Bamboo Salt jar on mossy stone",
  },
  {
    src: "/images/product-9x.webp",
    alt: "9X Purple Bamboo Salt collector jar",
  },
  {
    src: "/images/product-12x.webp",
    alt: "12X Sovereign Bamboo Salt jar in emerald light",
  },
];

export default function GalleryWallSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const topStripRef = useRef<HTMLDivElement>(null);
  const bottomStripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const updateStrips = () => {
      const sec = sectionRef.current;
      const topEl = topStripRef.current;
      const botEl = bottomStripRef.current;

      if (sec && topEl && botEl) {
        const rect = sec.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        // Progress 0..1 while gallery passes through viewport
        const total = vh + rect.height;
        const p = Math.min(1, Math.max(0, (vh - rect.top) / Math.max(1, total)));
        const shift = (p - 0.5) * 140;

        topEl.style.transform = `translate3d(${-shift}px, 0, 0)`;
        botEl.style.transform = `translate3d(${shift}px, 0, 0)`;
      }

      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateStrips);
    };

    updateStrips();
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
      id="gallery"
      className="scroll-mt-20 overflow-hidden bg-[#faf8f0] py-16 text-[#14230d] sm:py-24"
    >
      {/* Row 1: Top Horizontal Photo Strip */}
      <div className="overflow-hidden">
        <div
          ref={topStripRef}
          className="-mx-24 flex gap-3.5 will-change-transform sm:gap-5"
        >
          {[...TOP_STRIP_IMAGES, ...TOP_STRIP_IMAGES.slice(0, 2)].map(
            (img, idx) => (
              <div
                key={`top-${idx}`}
                className="relative aspect-[16/10] w-[58vw] shrink-0 overflow-hidden bg-[#0c1907] sm:w-[36vw] lg:w-[23vw]"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 60vw, 24vw"
                  className="object-cover"
                />
              </div>
            )
          )}
        </div>
      </div>

      {/* Row 2: Middle Feature Band (Left Photo | Center Sand Title Card | Right Photo) */}
      <div className="my-3.5 grid gap-3.5 sm:my-5 sm:gap-5 md:grid-cols-12">
        {/* Left Feature Photo (desktop) */}
        <div className="relative hidden aspect-[4/3] overflow-hidden bg-[#0c1907] md:col-span-4 md:block md:aspect-auto md:min-h-[340px] lg:min-h-[400px]">
          <Image
            src="/images/forest-backdrop.webp"
            alt="Sunbeams shining through Bamu emerald bamboo grove"
            fill
            sizes="34vw"
            className="object-cover"
          />
        </div>

        {/* Center Warm Sand Title Card (full-width on mobile, center column on desktop) */}
        <div className="relative flex min-h-[320px] items-center justify-center bg-[#ebe3c9] px-8 py-20 text-center sm:min-h-[360px] md:col-span-4 lg:min-h-[400px]">
          {/* Subtle corner notches matching reference wall card */}
          <span className="pointer-events-none absolute left-3 top-3 h-2 w-2 rounded-full bg-[#faf8f0]" />
          <span className="pointer-events-none absolute right-3 top-3 h-2 w-2 rounded-full bg-[#faf8f0]" />
          <span className="pointer-events-none absolute bottom-3 left-3 h-2 w-2 rounded-full bg-[#faf8f0]" />
          <span className="pointer-events-none absolute bottom-3 right-3 h-2 w-2 rounded-full bg-[#faf8f0]" />

          <div className="space-y-3">
            <span className="block text-[11px] font-semibold uppercase tracking-[0.24em] text-[#4c6930]">
              Bamu Gallery
            </span>
            <h2 className="text-3xl font-normal leading-[1.16] tracking-tight text-[#14230d] sm:text-4xl">
              A Living Wall
              <br />
              of Bamboo &amp; Fire
            </h2>
          </div>
        </div>

        {/* Right Feature Photo (desktop) */}
        <div className="relative hidden aspect-[4/3] overflow-hidden bg-[#0c1907] md:col-span-4 md:block md:aspect-auto md:min-h-[340px] lg:min-h-[400px]">
          <Image
            src="/images/craft-kiln.webp"
            alt="Roasting bamboo salt cylinders inside a pinewood kiln"
            fill
            sizes="34vw"
            className="object-cover"
          />
        </div>
      </div>

      {/* Row 3: Bottom Horizontal Photo Strip */}
      <div className="overflow-hidden">
        <div
          ref={bottomStripRef}
          className="-mx-24 flex gap-3.5 will-change-transform sm:gap-5"
        >
          {[...BOTTOM_STRIP_IMAGES, ...BOTTOM_STRIP_IMAGES.slice(0, 2)].map(
            (img, idx) => (
              <div
                key={`bot-${idx}`}
                className="relative aspect-[16/10] w-[62vw] shrink-0 overflow-hidden bg-[#0c1907] sm:w-[36vw] lg:w-[24vw]"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 62vw, 24vw"
                  className="object-cover"
                />
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
