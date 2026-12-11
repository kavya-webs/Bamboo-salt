"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, RotateCcw, ShoppingBag, X } from "lucide-react";
import { useCart } from "./CartProvider";

interface HeroNavbarProps {
  onReplayIntro?: () => void;
}

const MENU_LINKS = [
  { href: "/shop", label: "Shop Bamboo Salt" },
  { href: "/products/3x-roasted-bamboo-salt", label: "3X Roasted" },
  { href: "/products/6x-roasted-bamboo-salt", label: "6X Roasted" },
  { href: "/products/9x-roasted-bamboo-salt", label: "9X Master Purple" },
  { href: "/craft", label: "Our Craft" },
  { href: "/bulk-orders", label: "Bulk Orders" },
  { href: "/about", label: "About Bam" },
];

export default function HeroNavbar({ onReplayIntro }: HeroNavbarProps) {
  const { totalCount, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-40">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 py-5 sm:px-10 sm:py-6">
          <Link
            href="/"
            className="flex items-center gap-2 transition-opacity hover:opacity-85"
          >
            <Image
              src="/images/bam-logo.png"
              alt="Bam"
              width={417}
              height={197}
              priority
              className="h-7 w-auto object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)] sm:h-8"
            />
          </Link>

          <div className="flex items-center gap-3">
            {totalCount > 0 && (
              <button
                type="button"
                onClick={openCart}
                aria-label={`Open bag with ${totalCount} items`}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-black/35 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-black/60"
              >
                <ShoppingBag className="h-3.5 w-3.5 text-[#f6efcb]" />
                <span className="tabular-nums">{totalCount}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex cursor-pointer items-center justify-center rounded-md p-2 text-white transition-opacity hover:opacity-75"
            >
              <Menu className="h-6 w-6 drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]" />
            </button>
          </div>
        </div>
      </header>

      {/* Minimal Overlay Menu Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 bg-black/65 backdrop-blur-xs"
          />
          <nav
            aria-label="Main navigation"
            className="relative z-10 flex h-full w-full max-w-sm flex-col justify-between border-l border-[#cbe970]/15 bg-[#0c1907] p-8 text-[#f7f3da] shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#cbe970]/15 pb-5">
                <Image
                  src="/images/bam-logo.png"
                  alt="Bam"
                  width={417}
                  height={197}
                  className="h-7 w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="cursor-pointer rounded-full border border-[#cbe970]/25 p-2 text-[#f7f3da] transition-colors hover:bg-[#193310]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <ul className="mt-8 space-y-4">
                {MENU_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="block text-xl font-medium tracking-tight text-[#f7f3da] transition-colors hover:text-[#cbe970]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 border-t border-[#cbe970]/15 pt-6">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  openCart();
                }}
                className="flex w-full cursor-pointer items-center justify-between rounded-full bg-[#f6efcb] px-5 py-3 text-sm font-semibold text-[#0c1907] transition-colors hover:bg-[#cbe970]"
              >
                <span className="inline-flex items-center gap-2">
                  <ShoppingBag className="h-4 w-4" />
                  Shopping Bag
                </span>
                <span className="tabular-nums">{totalCount}</span>
              </button>

              {onReplayIntro && (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onReplayIntro();
                  }}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#cbe970]/30 px-5 py-2.5 text-xs font-medium text-[#cbe970] transition-colors hover:bg-[#162d0d]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Replay Bamboo Forest Intro
                </button>
              )}
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
