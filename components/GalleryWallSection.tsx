"use client";

import Image from "next/image";

interface GalleryImage {
  src: string;
  alt: string;
}

const TOP_STRIP_IMAGES: GalleryImage[] = [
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

const BOTTOM_STRIP_IMAGES: GalleryImage[] = [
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

function GalleryLoopStrip({
  images,
  direction,
  cardWidthClass,
  prefix,
}: {
  images: GalleryImage[];
  direction: "rtl" | "ltr";
  cardWidthClass: string;
  prefix: string;
}) {
  return (
    <div className="overflow-hidden">
      <div
        className={`flex w-max will-change-transform ${
          direction === "rtl" ? "animate-gallery-rtl" : "animate-gallery-ltr"
        }`}
      >
        {[0, 1].map((dup) => (
          <div
            key={`${prefix}-set-${dup}`}
            aria-hidden={dup === 1}
            className="flex shrink-0 gap-3.5 pr-3.5 sm:gap-5 sm:pr-5"
          >
            {images.map((img, idx) => (
              <div
                key={`${prefix}-${dup}-${idx}`}
                className={`relative aspect-[16/10] shrink-0 overflow-hidden bg-[#0c1907] ${cardWidthClass}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 62vw, 24vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function GalleryWallSection() {
  return (
    <section
      id="gallery"
      className="scroll-mt-20 overflow-hidden bg-[#fcfbf5] py-16 text-[#0a2e16] sm:py-24"
    >
      {/* Row 1: Top Horizontal Photo Strip (continuous right-to-left loop) */}
      <GalleryLoopStrip
        images={TOP_STRIP_IMAGES}
        direction="rtl"
        cardWidthClass="w-[58vw] sm:w-[36vw] lg:w-[23vw]"
        prefix="top"
      />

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

        {/* Center Sunlit Cream Title Card (full-width on mobile, center column on desktop) */}
        <div className="relative flex min-h-[320px] items-center justify-center bg-[#f2f5de] px-8 py-20 text-center ring-1 ring-[#1b7a34]/12 sm:min-h-[360px] md:col-span-4 lg:min-h-[400px]">
          {/* Subtle corner notches matching reference wall card */}
          <span className="pointer-events-none absolute left-3 top-3 h-2 w-2 rounded-full bg-[#1b7a34]/30" />
          <span className="pointer-events-none absolute right-3 top-3 h-2 w-2 rounded-full bg-[#1b7a34]/30" />
          <span className="pointer-events-none absolute bottom-3 left-3 h-2 w-2 rounded-full bg-[#1b7a34]/30" />
          <span className="pointer-events-none absolute bottom-3 right-3 h-2 w-2 rounded-full bg-[#1b7a34]/30" />

          <div className="space-y-3">
            <span className="block text-[11px] font-semibold uppercase tracking-[0.24em] text-[#1b7a34]">
              Bamu Gallery
            </span>
            <h2 className="text-3xl font-semibold leading-[1.16] tracking-tight text-[#0a2e16] sm:text-4xl">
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

      {/* Row 3: Bottom Horizontal Photo Strip (continuous left-to-right loop) */}
      <GalleryLoopStrip
        images={BOTTOM_STRIP_IMAGES}
        direction="ltr"
        cardWidthClass="w-[62vw] sm:w-[36vw] lg:w-[24vw]"
        prefix="bot"
      />
    </section>
  );
}
