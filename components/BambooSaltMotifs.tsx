interface MotifToneProps {
  tone?: "light" | "dark";
  className?: string;
}

/**
 * Segmented bamboo culm node divider centered on a faceted sea-salt crystal.
 */
export function BambooNodeDivider({
  tone = "light",
  className = "",
}: MotifToneProps) {
  const lineColor =
    tone === "dark" ? "bg-[#d8b36a]/25" : "bg-[#284225]/15";
  const nodeColor =
    tone === "dark" ? "bg-[#cbe970]/60" : "bg-[#4c6f38]/55";
  const crystalStroke =
    tone === "dark" ? "#e8cd8b" : "#3a5a2c";
  const crystalFill =
    tone === "dark" ? "rgba(232,205,139,0.18)" : "rgba(76,136,28,0.12)";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none flex items-center justify-center gap-3 ${className}`}
    >
      <div className="flex flex-1 items-center gap-1.5">
        <span className={`h-px flex-1 ${lineColor}`} />
        <span className={`h-2 w-0.5 rounded-full ${nodeColor}`} />
        <span className={`h-px w-8 sm:w-14 ${lineColor}`} />
      </div>

      <svg
        viewBox="0 0 32 32"
        className="animate-salt-shimmer h-6 w-6 shrink-0"
        fill="none"
      >
        <polygon
          points="16,3 27,12 22,28 10,28 5,12"
          fill={crystalFill}
          stroke={crystalStroke}
          strokeWidth="1.4"
        />
        <polyline
          points="5,12 16,17 27,12"
          stroke={crystalStroke}
          strokeWidth="1"
          opacity="0.7"
        />
        <line
          x1="16"
          y1="3"
          x2="16"
          y2="28"
          stroke={crystalStroke}
          strokeWidth="1"
          opacity="0.55"
        />
      </svg>

      <div className="flex flex-1 items-center gap-1.5">
        <span className={`h-px w-8 sm:w-14 ${lineColor}`} />
        <span className={`h-2 w-0.5 rounded-full ${nodeColor}`} />
        <span className={`h-px flex-1 ${lineColor}`} />
      </div>
    </div>
  );
}

/**
 * Animated segmented wild bamboo stalks & swaying leaves for framing sections.
 */
export function BambooStalkDecor({
  tone = "dark",
  side = "right",
  className = "",
}: MotifToneProps & { side?: "left" | "right" }) {
  const stalkColor = tone === "dark" ? "#cbe970" : "#2f4e27";
  const leafColor = tone === "dark" ? "#e8cd8b" : "#4c881c";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 340"
      fill="none"
      className={`animate-bamboo-sway pointer-events-none select-none ${
        side === "left" ? "-scale-x-100" : ""
      } ${className}`}
    >
      {/* Primary bamboo culm */}
      <g stroke={stalkColor} strokeWidth="2.2" opacity="0.5">
        <path d="M168 338 Q162 260 156 196" strokeLinecap="round" />
        <path d="M155 188 Q151 124 148 56" strokeLinecap="round" />
        <path d="M147 48 Q145 24 143 6" strokeLinecap="round" />
        {/* Bamboo culm internode rings */}
        <line x1="149" y1="192" x2="164" y2="191" strokeWidth="2.8" />
        <line x1="141" y1="52" x2="155" y2="51" strokeWidth="2.8" />
        <line x1="158" y1="268" x2="173" y2="267" strokeWidth="2.8" />
      </g>

      {/* Secondary slender stalk */}
      <g stroke={stalkColor} strokeWidth="1.5" opacity="0.35">
        <path d="M196 340 Q190 245 186 150" strokeLinecap="round" />
        <path d="M185 142 Q182 88 180 28" strokeLinecap="round" />
        <line x1="179" y1="146" x2="192" y2="145" strokeWidth="2.2" />
        <line x1="186" y1="240" x2="198" y2="239" strokeWidth="2.2" />
      </g>

      {/* Bamboo leaves */}
      <g fill={leafColor} opacity="0.45">
        <path d="M154 186 C126 170 98 178 86 198 C112 198 138 195 154 186 Z" />
        <path d="M156 184 C136 156 116 144 96 146 C116 164 134 176 156 184 Z" />
        <path d="M146 54 C118 42 86 52 72 72 C102 72 128 65 146 54 Z" />
        <path d="M148 50 C134 22 114 12 94 16 C112 32 128 42 148 50 Z" />
        <path d="M184 142 C164 126 142 128 128 140 C150 144 168 144 184 142 Z" />
      </g>
    </svg>
  );
}

/**
 * Drifting faceted salt crystal prisms & subtle 9X amethyst facets.
 */
export function SaltCrystalCluster({
  tone = "dark",
  className = "",
}: MotifToneProps) {
  const stroke = tone === "dark" ? "#e8cd8b" : "#3d5c38";
  const amethystStroke = tone === "dark" ? "#c3a3e8" : "#7d56af";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <svg
        viewBox="0 0 120 120"
        fill="none"
        className="animate-crystal-float h-full w-full"
      >
        <polygon
          points="56,14 82,34 74,68 40,68 30,36"
          fill={tone === "dark" ? "rgba(232,205,139,0.08)" : "rgba(61,92,56,0.06)"}
          stroke={stroke}
          strokeWidth="1.2"
          opacity="0.6"
        />
        <polyline
          points="30,36 56,46 82,34"
          stroke={stroke}
          strokeWidth="0.9"
          opacity="0.45"
        />
        <line
          x1="56"
          y1="14"
          x2="56"
          y2="68"
          stroke={stroke}
          strokeWidth="0.9"
          opacity="0.45"
        />

        {/* Smaller 9X Amethyst Salt Prism */}
        <polygon
          points="88,68 106,80 100,104 78,104 72,82"
          fill={tone === "dark" ? "rgba(195,163,232,0.12)" : "rgba(125,86,175,0.08)"}
          stroke={amethystStroke}
          strokeWidth="1.2"
          opacity="0.7"
        />
        <polyline
          points="72,82 88,89 106,80"
          stroke={amethystStroke}
          strokeWidth="0.8"
          opacity="0.5"
        />
      </svg>
    </div>
  );
}
