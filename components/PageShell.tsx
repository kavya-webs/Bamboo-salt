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
    <div className="relative min-h-screen bg-[#263623] text-[#14230d]">
      <HeroNavbar topTheme={topTheme} />
      <div className="relative z-10 flex min-h-screen flex-col bg-[#faf8ef] shadow-[0_24px_60px_rgba(0,0,0,0.38)]">
        {children}
      </div>
      <RevealFooter />
    </div>
  );
}
