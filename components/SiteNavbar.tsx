"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, RotateCcw, ShoppingBag, X } from "lucide-react";
import { useCart } from "./CartProvider";

interface SiteNavbarProps {
  onReplayIntro?: () => void;
}

export default function SiteNavbar({ onReplayIntro }: SiteNavbarProps) {
  const { totalCount, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "/shop", label: "Shop" },
    { href: "/craft", label: "Our Craft" },
    { href: "/#forms", label: "Powder vs. Granules" },
    { href: "/bulk-orders", label: "Bulk Orders" },
    { href: "/about", label: "About" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#cbe970]/15 bg-[#0c1907]/88 text-[#f7f3da] backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 transition-opacity hover:opacity-90"
        >
          <Image
            src="/images/bam-logo.png"
            alt="Bam"
            width={417}
            height={197}
            className="h-7 w-auto object-contain sm:h-8"
          />
          <span className="hidden border-l border-[#cbe970]/25 pl-2.5 text-[11px] uppercase tracking-[0.22em] text-[#cbe970]/80 sm:inline">
            Bamboo Salt
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-[#e4e6cf]/85 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-[#cbe970]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          {onReplayIntro && (
            <button
              type="button"
              onClick={onReplayIntro}
              className="hidden cursor-pointer items-center gap-1.5 rounded-full border border-[#cbe970]/30 bg-[#183010]/70 px-3 py-1.5 text-xs font-medium text-[#e8ecc8] transition-colors hover:border-[#cbe970]/60 hover:text-[#cbe970] sm:inline-flex"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Replay Intro
            </button>
          )}

          <button
            type="button"
            onClick={openCart}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#f6efcb] px-3.5 py-1.5 text-xs font-semibold text-[#0c1907] transition-all hover:bg-[#cbe970] sm:px-4 sm:py-2 sm:text-sm"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Bag</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#0c1907] px-1.5 text-[11px] font-bold text-[#f6efcb] tabular-nums">
              {totalCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[#cbe970]/25 p-2 text-[#f7f3da] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#cbe970]/15 bg-[#0c1907] px-5 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-sm font-medium text-[#e4e6cf]">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-1 transition-colors hover:text-[#cbe970]"
              >
                {link.label}
              </Link>
            ))}
            {onReplayIntro && (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onReplayIntro();
                }}
                className="mt-1 inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-full border border-[#cbe970]/35 px-3 py-1.5 text-xs text-[#cbe970]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Replay Intro
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
