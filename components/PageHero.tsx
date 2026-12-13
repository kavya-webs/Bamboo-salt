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
    <section className="relative overflow-hidden border-b border-[#a1b18c]/25 bg-[#304e42] pb-16 pt-28 text-[#f4f3ee] sm:pb-20 sm:pt-32">
      {/* Forest Backdrop Image + Deep Pine Gradient */}
      <div className="absolute inset-0">
        <Image
          src={backgroundImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-22"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1e332a]/80 via-[#304e42]/80 to-[#304e42]" />
        <div
          aria-hidden="true"
          className="animate-ember-pulse pointer-events-none absolute -right-24 top-8 h-72 w-72 rounded-full bg-[#a1b18c]/20 blur-3xl"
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
        <span className="inline-flex items-center gap-2 rounded-full border border-[#a1b18c]/35 bg-[#355a42]/90 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#dad7ce]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#a1b18c]" />
          {eyebrow}
        </span>

        <h1
          className={`mt-4 text-3xl font-semibold leading-[1.1] tracking-tight text-[#f4f3ee] sm:text-5xl ${
            isCentered ? "mx-auto max-w-3xl" : "max-w-3xl"
          }`}
        >
          {title}
        </h1>

        <p
          className={`mt-4 text-sm leading-relaxed text-[#dad7ce] sm:text-base ${
            isCentered ? "mx-auto max-w-2xl" : "max-w-2xl"
          }`}
        >
          {description}
        </p>
      </div>
    </section>
  );
}
