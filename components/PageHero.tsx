import Image from "next/image";
import { BambooStalkDecor, SaltCrystalCluster } from "./BambooSaltMotifs";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
  backgroundImage?: string;
}

/**
 * Unified Bamboo & Salt dark emerald forest hero header for inner pages,
 * pairing top clearance for the transparent navbar with animated bamboo/crystal motifs.
 */
export default function PageHero({
  eyebrow,
  title,
  description,
  align = "left",
  backgroundImage = "/images/forest-backdrop.webp",
}: PageHeroProps) {
  const isCentered = align === "center";

  return (
    <section className="relative overflow-hidden border-b border-[#d8b36a]/20 bg-[#09160d] pb-16 pt-28 text-[#f7f3da] sm:pb-20 sm:pt-32">
      {/* Forest Backdrop Image + Warm Ember Gradient */}
      <div className="absolute inset-0">
        <Image
          src={backgroundImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-28"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#09160d]/70 via-[#09160d]/80 to-[#09160d]" />
        <div
          aria-hidden="true"
          className="animate-ember-pulse pointer-events-none absolute -right-24 top-8 h-72 w-72 rounded-full bg-[#d8b36a]/15 blur-3xl"
        />
      </div>

      {/* Animated Bamboo & Salt Crystal Motifs */}
      <BambooStalkDecor
        tone="dark"
        side="right"
        className="absolute -bottom-8 right-0 h-64 w-44 opacity-30 sm:h-80 sm:w-56"
      />
      <SaltCrystalCluster
        tone="dark"
        className="absolute left-6 top-20 hidden h-20 w-20 opacity-45 md:block"
      />

      <div
        className={`relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 ${
          isCentered ? "text-center" : ""
        }`}
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-[#d8b36a]/30 bg-[#122616]/85 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e8cd8b]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#cbe970]" />
          {eyebrow}
        </span>

        <h1
          className={`mt-4 text-3xl font-semibold leading-[1.1] tracking-tight text-[#f7f3da] sm:text-5xl ${
            isCentered ? "mx-auto max-w-3xl" : "max-w-3xl"
          }`}
        >
          {title}
        </h1>

        <p
          className={`mt-4 text-sm leading-relaxed text-[#cdd6c0] sm:text-base ${
            isCentered ? "mx-auto max-w-2xl" : "max-w-2xl"
          }`}
        >
          {description}
        </p>
      </div>
    </section>
  );
}
