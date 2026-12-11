import Image from "next/image";

interface BamuLogoProps {
  variant?: "nav" | "loader";
  className?: string;
}

export default function BamuLogo({
  variant = "nav",
  className = "",
}: BamuLogoProps) {
  if (variant === "loader") {
    return (
      <div
        className={`inline-flex items-center justify-center gap-3 sm:gap-4 ${className}`}
      >
        <Image
          src="/images/bamu-icon.png"
          alt=""
          width={105}
          height={197}
          priority
          draggable={false}
          className="h-16 w-auto object-contain sm:h-24 md:h-28"
        />
        <span
          className="font-bold leading-none tracking-[-0.03em] text-[#f6efcb]"
          style={{ fontSize: "clamp(3rem, 7vw, 5.5rem)" }}
        >
          Bamu
        </span>
      </div>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <Image
        src="/images/bamu-icon.png"
        alt=""
        width={105}
        height={197}
        priority
        draggable={false}
        className="h-7 w-auto object-contain sm:h-8"
      />
      <span className="text-xl font-bold leading-none tracking-[-0.03em] text-[#f6efcb] sm:text-2xl">
        Bamu
      </span>
    </span>
  );
}
