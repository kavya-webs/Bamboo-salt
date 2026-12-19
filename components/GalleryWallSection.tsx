"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Expand, X } from "lucide-react";
import { BambooNodeDivider, BambooStalkDecor } from "./BambooSaltMotifs";

interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
}

const TOP_STRIP_IMAGES: GalleryImage[] = [
  {
    src: "/images/hero-bamboo-grove.webp",
    alt: "Sunlit emerald bamboo forest canopy",
    caption: "3-Year Mature Wild Bamboo",
  },
  {
    src: "/images/process-01-cut.webp",
    alt: "Artisan harvesting mature green bamboo in Damyang grove",
    caption: "Dawn Bamboo Harvest",
  },
  {
    src: "/images/process-02-pack.webp",
    alt: "Bamboo cylinders packed with sea salt and red Hwangto clay",
    caption: "Hwangto Clay Sealing",
  },
  {
    src: "/images/craft-kiln.webp",
    alt: "Traditional pinewood kiln roasting bamboo trunks",
    caption: "Pinewood Kiln Firing",
  },
  {
    src: "/images/process-04-molten.webp",
    alt: "Molten purple bamboo salt flowing from furnace",
    caption: "1,500°C Molten Core",
  },
];

const BOTTOM_STRIP_IMAGES: GalleryImage[] = [
  {
    src: "/images/process-05-grade.webp",
    alt: "Purple bamboo salt stone, granules, and fine powder",
    caption: "Amethyst Crystal Grading",
  },
  {
    src: "/images/product-3x.webp",
    alt: "3X Roasted Bamboo Salt jar in bamboo forest",
    caption: "3X Daily Roast",
  },
  {
    src: "/images/product-6x.webp",
    alt: "6X Roasted Bamboo Salt jar on mossy stone",
    caption: "6X Amber Mineral",
  },
  {
    src: "/images/product-9x.webp",
    alt: "9X Purple Bamboo Salt collector jar",
    caption: "9X Master Purple",
  },
  {
    src: "/images/product-12x.webp",
    alt: "12X Sovereign Bamboo Salt jar in emerald light",
    caption: "12X Sovereign Reserve",
  },
];

function GalleryLoopStrip({
  images,
  direction,
  cardWidthClass,
  prefix,
  onSelect,
}: {
  images: GalleryImage[];
  direction: "rtl" | "ltr";
  cardWidthClass: string;
  prefix: string;
  onSelect: (img: GalleryImage) => void;
}) {
  return (
    <div className="overflow-hidden">
      <div
        className={`flex w-max will-change-transform hover:[animation-play-state:paused] ${
          direction === "rtl" ? "animate-gallery-rtl" : "animate-gallery-ltr"
        }`}
      >
        {[0, 1].map((dup) => (
          <div
            key={`${prefix}-set-${dup}`}
            aria-hidden={dup === 1}
            className="flex shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4 md:gap-5 md:pr-5"
          >
            {images.map((img, idx) => (
              <button
                key={`${prefix}-${dup}-${idx}`}
                type="button"
                tabIndex={dup === 1 ? -1 : 0}
                onClick={() => onSelect(img)}
                aria-label={`Inspect ${img.caption}`}
                className={`group relative aspect-[4/3] shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-white/15 bg-[#05180c] text-left shadow-md transition-transform duration-300 hover:border-[#8df542]/45 sm:aspect-[16/10] sm:rounded-3xl ${cardWidthClass}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 60vw, 24vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04140a]/75 via-transparent to-transparent" />
                <span className="pointer-events-none absolute bottom-2.5 left-3 right-3 truncate text-[11px] font-medium text-[#f4f9ef] sm:bottom-3 sm:left-4 sm:text-xs">
                  {img.caption}
                </span>
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function GalleryWallSection() {
  const [activePhoto, setActivePhoto] = useState<GalleryImage | null>(null);

  useEffect(() => {
    if (!activePhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePhoto(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePhoto]);

  const forestFeature: GalleryImage = {
    src: "/images/forest-backdrop.webp",
    alt: "Sunbeams shining through Bamu emerald bamboo grove",
    caption: "Sunlit Damyang Bamboo Groves",
  };

  const kilnFeature: GalleryImage = {
    src: "/images/craft-kiln.webp",
    alt: "Roasting bamboo salt cylinders inside a pinewood kiln",
    caption: "Pinewood Kiln Roasting Chambers",
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-gradient-to-b from-[#082412] via-[#0b2e17] to-[#082412] py-16 text-[#fcfbf5] sm:py-24"
    >
      <BambooStalkDecor
        tone="dark"
        side="right"
        className="pointer-events-none absolute -top-10 -right-10 h-72 w-44 opacity-15"
      />

      <div className="mx-auto mb-8 max-w-[1380px] px-5 sm:mb-10 sm:px-8">
        <BambooNodeDivider tone="dark" className="mb-8 md:mb-0" />
      </div>

      {/* Mobile Compact Editorial Intro + Feature Bento Pair (< md) */}
      <div className="mx-auto mb-4 max-w-xl px-4 md:hidden">
        <div className="apple-liquid-glass rounded-3xl p-5 text-center">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8df542]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#8df542]" />
            05 &bull; Bamu Gallery
          </span>
          <h2
            id="gallery-heading"
            className="mt-1.5 text-2xl font-semibold leading-tight tracking-tight text-white"
          >
            A Living Wall of Bamboo &amp; Fire
          </h2>
          <p className="mt-1.5 text-xs text-[#cde4c6]">
            Tap any moment from wild harvest to amethyst crystal to inspect.
          </p>
        </div>

        {/* Side-by-Side Balanced Mobile Bento Feature Duo */}
        <div className="mt-3 grid grid-cols-2 gap-3">
          {[forestFeature, kilnFeature].map((feat) => (
            <button
              key={feat.src}
              type="button"
              onClick={() => setActivePhoto(feat)}
              aria-label={`Inspect ${feat.caption}`}
              className="group relative aspect-[4/5] cursor-pointer overflow-hidden rounded-2xl border border-white/15 bg-[#04140a] text-left shadow-md"
            >
              <Image
                src={feat.src}
                alt={feat.alt}
                fill
                sizes="48vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04140a]/85 via-transparent to-transparent" />
              <span className="pointer-events-none absolute bottom-2.5 left-3 right-3 text-[11px] font-semibold leading-tight text-white">
                {feat.caption}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Row 1: Top Horizontal Photo Strip (continuous right-to-left loop) */}
      <GalleryLoopStrip
        images={TOP_STRIP_IMAGES}
        direction="rtl"
        cardWidthClass="w-[58vw] sm:w-[36vw] lg:w-[23vw]"
        prefix="top"
        onSelect={setActivePhoto}
      />

      {/* Row 2: Desktop Feature Band (Left Forest Photo | Center Liquid Glass Wall Card | Right Kiln Photo) */}
      <div className="mx-auto my-5 hidden max-w-[1440px] gap-5 px-5 md:grid md:grid-cols-12">
        <button
          type="button"
          onClick={() => setActivePhoto(forestFeature)}
          aria-label={`Inspect ${forestFeature.caption}`}
          className="group relative cursor-pointer overflow-hidden rounded-3xl border border-white/15 bg-[#05180c] text-left md:col-span-4 md:min-h-[340px] lg:min-h-[390px]"
        >
          <Image
            src={forestFeature.src}
            alt={forestFeature.alt}
            fill
            sizes="34vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04140a]/70 via-transparent to-transparent" />
          <span className="pointer-events-none absolute bottom-4 left-5 flex items-center gap-2 text-xs font-semibold text-white">
            {forestFeature.caption}
            <Expand className="h-3.5 w-3.5 text-[#8df542]" />
          </span>
        </button>

        <div className="apple-liquid-glass relative flex min-h-[340px] items-center justify-center rounded-3xl px-8 py-16 text-center md:col-span-4 lg:min-h-[390px]">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8df542]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#8df542]" />
              05 &bull; Bamu Gallery
            </span>
            <h2 className="text-3xl font-semibold leading-[1.16] tracking-tight text-white lg:text-4xl">
              A Living Wall
              <br />
              of Bamboo &amp; Fire
            </h2>
            <p className="mx-auto max-w-xs text-xs leading-relaxed text-[#d9ecd2]/88">
              Hover to pause any strip or select a frame to view full-resolution craft details.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setActivePhoto(kilnFeature)}
          aria-label={`Inspect ${kilnFeature.caption}`}
          className="group relative cursor-pointer overflow-hidden rounded-3xl border border-white/15 bg-[#05180c] text-left md:col-span-4 md:min-h-[340px] lg:min-h-[390px]"
        >
          <Image
            src={kilnFeature.src}
            alt={kilnFeature.alt}
            fill
            sizes="34vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04140a]/70 via-transparent to-transparent" />
          <span className="pointer-events-none absolute bottom-4 left-5 flex items-center gap-2 text-xs font-semibold text-white">
            {kilnFeature.caption}
            <Expand className="h-3.5 w-3.5 text-[#ffd966]" />
          </span>
        </button>
      </div>

      {/* Row 3: Bottom Horizontal Photo Strip (continuous left-to-right loop) */}
      <div className="mt-3 md:mt-0">
        <GalleryLoopStrip
          images={BOTTOM_STRIP_IMAGES}
          direction="ltr"
          cardWidthClass="w-[58vw] sm:w-[36vw] lg:w-[24vw]"
          prefix="bot"
          onSelect={setActivePhoto}
        />
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          onClick={() => setActivePhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-5 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setActivePhoto(null)}
            aria-label="Close gallery preview"
            className="absolute right-5 top-5 cursor-pointer rounded-full border border-white/25 bg-white/15 p-2.5 text-white transition-colors hover:bg-white/25"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl overflow-hidden rounded-3xl border border-white/20 bg-[#082412] shadow-2xl"
          >
            <div className="relative aspect-[16/10] w-full bg-black">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="90vw"
                className="object-cover"
              />
            </div>
            <div className="flex items-center justify-between gap-4 px-5 py-4">
              <p className="text-sm font-semibold text-white">
                {activePhoto.caption}
              </p>
              <span className="text-xs text-[#b4d6b0]">Bamu Kiln Archive</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
