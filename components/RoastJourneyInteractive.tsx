"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Flame, Layers, Sparkles, Thermometer } from "lucide-react";

interface RoastStageSpec {
  roast: "3X" | "6X" | "9X" | "12X";
  label: string;
  slug: string;
  temp: string;
  hours: string;
  ph: string;
  bambooCycles: string;
  flameHeight: number;
  wallStart: string;
  wallEnd: string;
  saltTop: string;
  saltBottom: string;
  crystalGlow: string;
  badgeClass: string;
  kilnState: string;
  note: string;
}

const ROAST_STAGES: RoastStageSpec[] = [
  {
    roast: "3X",
    label: "3X Daily Balance",
    slug: "/products/3x-roasted-bamboo-salt",
    temp: "800°C",
    hours: "240 hrs",
    ph: "pH 9.5+",
    bambooCycles: "3 Bamboo Cylinders",
    flameHeight: 42,
    wallStart: "#478a32",
    wallEnd: "#2a5e22",
    saltTop: "#faf7eb",
    saltBottom: "#e9e2ca",
    crystalGlow: "rgba(141, 245, 66, 0.25)",
    badgeClass: "bg-[#8df542] text-[#082412]",
    kilnState: "Botanical Sap Infusion",
    note: "Three crisp pinewood firings purge damp bitterns and fuse West Sea crystals with warm nutty bamboo aroma.",
  },
  {
    roast: "6X",
    label: "6X Amber Mineral",
    slug: "/products/6x-roasted-bamboo-salt",
    temp: "1,000°C",
    hours: "480 hrs",
    ph: "pH 10.2+",
    bambooCycles: "6 Bamboo Cylinders",
    flameHeight: 58,
    wallStart: "#8c6936",
    wallEnd: "#4d3519",
    saltTop: "#ffebaa",
    saltBottom: "#d9a44b",
    crystalGlow: "rgba(255, 217, 102, 0.3)",
    badgeClass: "bg-[#ffd966] text-[#082412]",
    kilnState: "Caramelized Charcoal Core",
    note: "Re-packed six times in fresh bamboo and iron-rich Hwangto clay, building rich umami and silky alkaline balance.",
  },
  {
    roast: "9X",
    label: "9X Purple Lava",
    slug: "/products/9x-roasted-bamboo-salt",
    temp: "1,350°C–1,500°C",
    hours: "720 hrs",
    ph: "pH 11.2+",
    bambooCycles: "9 Bamboo Cylinders",
    flameHeight: 82,
    wallStart: "#574a5c",
    wallEnd: "#2b202d",
    saltTop: "#d7a6ff",
    saltBottom: "#8444bd",
    crystalGlow: "rgba(208, 154, 255, 0.38)",
    badgeClass: "bg-[#d09aff] text-[#190a29]",
    kilnState: "Full Volcanic Liquefaction",
    note: "Pine resin surges the ninth furnace roast past 1,350°C, melting salt, bamboo ash, and mountain clay into solid purple stone.",
  },
  {
    roast: "12X",
    label: "12X Sovereign",
    slug: "/products/12x-roasted-bamboo-salt",
    temp: "1,500°C+",
    hours: "1,000+ hrs",
    ph: "pH 11.5+",
    bambooCycles: "12 Bamboo Cylinders",
    flameHeight: 100,
    wallStart: "#d7d4df",
    wallEnd: "#74687d",
    saltTop: "#efd5ff",
    saltBottom: "#9e4be6",
    crystalGlow: "rgba(232, 180, 255, 0.45)",
    badgeClass: "bg-gradient-to-r from-[#ffd966] to-[#e2b8ff] text-[#140a1f]",
    kilnState: "Crystalline Jade-Amethyst Peak",
    note: "Twelve obsessive cycles yield an ultra-rare, high-alkaline amethyst ingot prized for ceremonial tonics and mineral vitality.",
  },
];

/**
 * Interactive Bamboo-to-Salt cutaway explorer showing live temperature,
 * Hwangto clay seal, pinewood flame intensity, and salt crystallization across 3X-12X.
 */
export default function RoastJourneyInteractive() {
  const [selectedIdx, setSelectedIdx] = useState(2); // Default highlight: 9X Purple Lava
  const [texture, setTexture] = useState<"powder" | "granules">("granules");
  const spec = ROAST_STAGES[selectedIdx];

  return (
    <div className="apple-liquid-glass relative mb-14 overflow-hidden rounded-[30px] p-5 sm:mb-16 sm:p-8">
      {/* Subtle kiln aura matching active firing tier */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-72 w-72 rounded-full blur-3xl transition-colors duration-500"
        style={{
          background: `radial-gradient(circle, ${spec.crystalGlow} 0%, transparent 72%)`,
        }}
      />

      <div className="relative z-10 grid items-center gap-7 lg:grid-cols-12 lg:gap-10">
        {/* Left: Interactive Selector + Telemetry Specs */}
        <div className="space-y-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8df542]">
              <Sparkles className="h-3.5 w-3.5" />
              Interactive Kiln Cross-Section
            </span>

            {/* Powder vs Granules interactive switch */}
            <div
              role="group"
              aria-label="Inspect salt grain structure"
              className="inline-flex rounded-full border border-white/15 bg-[#061b0e]/70 p-0.5 text-[11px] font-semibold"
            >
              {(["granules", "powder"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setTexture(mode)}
                  className={`cursor-pointer rounded-full px-3 py-1 capitalize transition-colors ${
                    texture === mode
                      ? "bg-[#8df542] text-[#082412]"
                      : "text-white/75 hover:text-white"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Watch How Heat Transforms the Harvest
          </h3>

          {/* Interactive 3X / 6X / 9X / 12X Firing Stepper */}
          <div
            role="tablist"
            aria-label="Bamboo salt roasting stages"
            className="grid grid-cols-2 gap-2 sm:grid-cols-4"
          >
            {ROAST_STAGES.map((stage, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={stage.roast}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedIdx(idx)}
                  className={`cursor-pointer rounded-2xl border px-3 py-2.5 text-left transition-all ${
                    active
                      ? "border-white/35 bg-white/18 shadow-md"
                      : "border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/10"
                  }`}
                >
                  <span
                    className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                      active
                        ? stage.badgeClass
                        : "bg-white/10 text-white/80"
                    }`}
                  >
                    {stage.roast}
                  </span>
                  <span className="mt-1.5 block text-xs font-medium text-[#ecf7dc]">
                    {stage.temp}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Live Telemetry Readout */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-[#061c0e]/65 px-3.5 py-2.5">
              <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#9cf542]">
                <Thermometer className="h-3 w-3" /> Peak Heat
              </span>
              <p className="mt-0.5 text-sm font-semibold text-white tabular-nums sm:text-base">
                {spec.temp}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#061c0e]/65 px-3.5 py-2.5">
              <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#ffd966]">
                <Flame className="h-3 w-3" /> Kiln Time
              </span>
              <p className="mt-0.5 text-sm font-semibold text-white tabular-nums sm:text-base">
                {spec.hours}
              </p>
            </div>
            <div className="col-span-2 rounded-2xl border border-white/10 bg-[#061c0e]/65 px-3.5 py-2.5 sm:col-span-1">
              <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#d09aff]">
                <Layers className="h-3 w-3" /> Alkalinity
              </span>
              <p className="mt-0.5 text-sm font-semibold text-white tabular-nums sm:text-base">
                {spec.ph}
              </p>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-[#e4f3dc]/90">
            <strong className="font-semibold text-white">
              {spec.kilnState}:
            </strong>{" "}
            {spec.note}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href={spec.slug}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] transition-transform hover:scale-[1.03] ${spec.badgeClass}`}
            >
              Inspect {spec.roast} {texture === "granules" ? "Granules" : "Powder"}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <span className="text-xs text-[#b8ddb8]">{spec.bambooCycles}</span>
          </div>
        </div>

        {/* Right: Animated SVG Bamboo Cylinder Cutaway & Pinewood Flame */}
        <div className="flex items-center justify-center lg:col-span-5">
          <div className="relative flex w-full max-w-[300px] flex-col items-center rounded-3xl border border-white/15 bg-[#05180c]/75 p-5 shadow-inner">
            <span className="mb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#ffd966]">
              Cutaway Diagram &bull; {spec.roast}
            </span>

            <svg
              viewBox="0 0 220 245"
              className="h-56 w-52 overflow-visible sm:h-64 sm:w-56"
              role="img"
              aria-label={`${spec.label} bamboo salt cylinder cutaway in ${texture} form`}
            >
              <defs>
                <linearGradient id="bambooWallGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor={spec.wallStart} />
                  <stop offset="100%" stopColor={spec.wallEnd} />
                </linearGradient>
                <linearGradient id="saltCoreGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={spec.saltTop} />
                  <stop offset="100%" stopColor={spec.saltBottom} />
                </linearGradient>
                <linearGradient id="kilnFlameGrad" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="#ff551a" />
                  <stop offset="55%" stopColor="#ffaa2b" />
                  <stop offset="100%" stopColor="#fff39e" />
                </linearGradient>
              </defs>

              {/* Outer Bamboo Culm Silhouette */}
              <rect
                x="48"
                y="42"
                width="124"
                height="136"
                rx="14"
                fill="url(#bambooWallGrad)"
                stroke="rgba(255,255,255,0.28)"
                strokeWidth="1.5"
              />
              {/* Bamboo internode ridge */}
              <line
                x1="46"
                y1="112"
                x2="174"
                y2="112"
                stroke="rgba(255,255,255,0.25)"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Red Hwangto Clay Seal Cap */}
              <path
                d="M52 44 Q110 24 168 44 L164 58 Q110 50 56 58 Z"
                fill="#b84a27"
                stroke="#e07a52"
                strokeWidth="1.2"
              />
              <text
                x="110"
                y="42"
                textAnchor="middle"
                fill="#ffe9d6"
                fontSize="8"
                fontWeight="700"
                letterSpacing="1.2"
              >
                HWANGTO CLAY SEAL
              </text>

              {/* Interior Salt Core Chamber */}
              <rect
                x="68"
                y="62"
                width="84"
                height="104"
                rx="8"
                fill="url(#saltCoreGrad)"
                stroke="rgba(255,255,255,0.35)"
                strokeWidth="1"
              />

              {/* Crystal Granules vs Fine Powder Pattern */}
              {texture === "granules" ? (
                <g fill="rgba(255,255,255,0.48)" stroke="rgba(20,10,30,0.18)" strokeWidth="0.6">
                  <polygon points="82,78 90,74 96,82 88,88 80,84" />
                  <polygon points="104,76 114,72 119,82 108,87 101,82" />
                  <polygon points="128,80 138,76 144,85 135,91 126,86" />
                  <polygon points="78,104 88,99 95,109 85,116 76,109" />
                  <polygon points="102,102 113,98 119,108 109,115 100,109" />
                  <polygon points="126,106 138,101 143,112 134,118 124,112" />
                  <polygon points="84,132 95,127 102,138 92,145 82,139" />
                  <polygon points="112,130 124,126 130,137 120,144 110,138" />
                </g>
              ) : (
                <g fill="rgba(255,255,255,0.6)">
                  {Array.from({ length: 24 }).map((_, dotIdx) => {
                    const col = dotIdx % 4;
                    const row = Math.floor(dotIdx / 4);
                    return (
                      <circle
                        key={dotIdx}
                        cx={80 + col * 20 + (row % 2) * 5}
                        cy={74 + row * 15}
                        r="2.2"
                      />
                    );
                  })}
                </g>
              )}

              {/* Label inside chamber */}
              <text
                x="110"
                y="158"
                textAnchor="middle"
                fill="rgba(8,24,12,0.85)"
                fontSize="8.5"
                fontWeight="800"
                letterSpacing="0.8"
              >
                {texture === "granules" ? "CRYSTAL GRANULES" : "MILLED POWDER"}
              </text>

              {/* Dynamic Pinewood Kiln Flames Under Bamboo */}
              <g
                transform={`translate(0, ${Math.round((100 - spec.flameHeight) * 0.28)}) scale(1, ${(0.55 + spec.flameHeight * 0.0045).toFixed(2)})`}
                style={{ transformOrigin: "110px 232px" }}
              >
                <path
                  d="M62 232 Q74 186 92 204 Q108 164 126 202 Q144 182 158 232 Z"
                  fill="url(#kilnFlameGrad)"
                  opacity="0.92"
                />
                <path
                  d="M82 232 Q95 198 110 212 Q125 190 138 232 Z"
                  fill="#fff7bd"
                  opacity="0.85"
                />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
