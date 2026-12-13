import type { ReactNode } from "react";
import HeroNavbar from "./HeroNavbar";
import RevealFooter from "./RevealFooter";

interface PageShellProps {
  children: ReactNode;
  topTheme?: "dark" | "light";
}

/**
 * Shared site shell pairing the transparent scroll-up HeroNavbar
 * with the foreground z-10 curtain wrapping RevealFooter on every page.
 */
export default function PageShell({
  children,
  topTheme = "dark",
}: PageShellProps) {
  return (
    <div className="relative min-h-screen bg-[#304e42] text-[#304e42]">
      <HeroNavbar topTheme={topTheme} />
      <div className="relative z-10 flex min-h-screen flex-col bg-[#f4f3ee] shadow-[0_24px_60px_rgba(30,51,42,0.35)]">
        {children}
      </div>
      <RevealFooter />
    </div>
  );
}
