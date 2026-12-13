"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calendar, Menu, RotateCcw, ShoppingBag, X } from "lucide-react";
import BamuLogo from "./BamuLogo";
import { BambooStalkDecor, SaltCrystalCluster } from "./BambooSaltMotifs";
import { useCart } from "./CartProvider";

export interface HeroNavbarProps {
  onReplayIntro?: () => void;
  topTheme?: "dark" | "light";
}

const DESKTOP_NAV_LINKS = [
  { href: "/shop", label: "Shop" },
  { href: "/insights", label: "Insights" },
  { href: "/faqs", label: "FAQs" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const MOBILE_SLIDER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop Bamboo Salt" },
  { href: "/insights", label: "Insights & Journal" },
  { href: "/faqs", label: "FAQs" },
  { href: "/about", label: "About Bamu" },
  { href: "/contact", label: "Contact Us" },
  { href: "/craft", label: "Our 9X Kiln Craft" },
  { href: "/bulk-orders", label: "Bulk Wholesale" },
];

export default function HeroNavbar({
  onReplayIntro,
  topTheme = "dark",
}: HeroNavbarProps) {
  const pathname = usePathname();
  const { totalCount, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let lastY = Math.max(0, window.scrollY);
    const rafId = window.requestAnimationFrame(() => {
      setScrolled(lastY > 80);
      setVisible(lastY <= 80);
    });

    const onScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const delta = currentY - lastY;

      setScrolled(currentY > 80);

      if (currentY <= 80) {
        setVisible(true);
      } else if (delta > 6) {
        // Hide while scrolling down so header never blocks page or footer content
        setVisible(false);
      } else if (delta < -6 && currentY < maxScroll - 2) {
        // Appear on upward scroll from any point of the page
        setVisible(true);
      }

      lastY = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const showNavbar = visible || menuOpen;
  const lightTopInk = !scrolled && topTheme === "light";

  return (
    <>
      {/* Transparent Header (non-sticky: slides out on scroll-down, returns on scroll-up) */}
      <header
        className={`fixed left-0 right-0 top-0 z-40 bg-transparent transition-all duration-300 ${
          showNavbar
            ? "translate-y-0 opacity-100"
            : "-translate-y-full pointer-events-none opacity-0"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-3 px-4 py-4 sm:px-6 md:px-8 lg:px-10 lg:py-5">
          {/* Brand Logo (frosted pine pill only when scrolled over light pages) */}
          <Link
            href="/"
            className={`inline-flex shrink-0 items-center gap-2 rounded-full transition-all duration-300 hover:opacity-90 ${
              scrolled
                ? "border border-[#a1b18c]/30 bg-[#304e42]/80 px-3.5 py-1.5 text-[#f4f3ee] backdrop-blur-md shadow-md"
                : lightTopInk
                  ? "text-[#304e42]"
                  : "text-[#f4f3ee] drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]"
            }`}
          >
            <BamuLogo tone={lightTopInk ? "dark" : "light"} />
          </Link>

          {/* Desktop & Tablet Inline Nav Items (hidden on mobile; mobile uses slider) */}
          <nav
            aria-label="Desktop primary navigation"
            className={`hidden md:flex items-center rounded-full transition-all duration-300 md:gap-1 lg:gap-2 ${
              scrolled
                ? "border border-[#a1b18c]/30 bg-[#304e42]/82 px-3 py-1.5 backdrop-blur-md shadow-lg"
                : lightTopInk
                  ? "bg-transparent px-2 py-1"
                  : "bg-[#304e42]/38 px-3 py-1.5 backdrop-blur-[2px]"
            }`}
          >
            {DESKTOP_NAV_LINKS.map((link) => {
              const active =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(`${link.href}/`));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-full px-2.5 py-1 text-xs font-medium tracking-wide transition-colors lg:px-3.5 lg:text-sm ${
                    active
                      ? lightTopInk
                        ? "bg-[#304e42]/12 font-semibold text-[#304e42]"
                        : "bg-white/15 font-semibold text-[#dad7ce]"
                      : lightTopInk
                        ? "text-[#304e42]/85 hover:bg-[#304e42]/8 hover:text-[#304e42]"
                        : "text-[#f4f3ee]/90 hover:bg-white/10 hover:text-[#dad7ce]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions: Inquiry CTA (Desktop/Tablet), Bag, Mobile Slider Trigger */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            {totalCount > 0 && (
              <button
                type="button"
                onClick={openCart}
                aria-label={`Open bag with ${totalCount} items`}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold backdrop-blur-md transition-colors ${
                  lightTopInk
                    ? "border-[#304e42]/20 bg-white/85 text-[#304e42] hover:bg-white"
                    : "border-[#a1b18c]/35 bg-[#304e42]/75 text-[#f4f3ee] hover:bg-[#355a42]"
                }`}
              >
                <ShoppingBag className="h-3.5 w-3.5 text-[#a1b18c]" />
                <span className="tabular-nums">{totalCount}</span>
              </button>
            )}

            {/* Inquiry CTA (Desktop & Tablet) */}
            <Link
              href="/inquiry"
              className={`hidden md:inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold tracking-wide transition-all lg:px-4 ${
                pathname === "/inquiry"
                  ? "bg-[#a1b18c] text-[#304e42] shadow-md"
                  : lightTopInk
                    ? "bg-[#304e42] text-[#f4f3ee] hover:bg-[#355a42]"
                    : "border border-[#dad7ce]/40 bg-[#dad7ce] text-[#304e42] shadow-md hover:bg-[#a1b18c]"
              }`}
            >
              <Calendar className="h-3.5 w-3.5" />
              <span>Inquiry</span>
            </Link>

            {/* Mobile Slider Trigger (< 768px only) */}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className={`inline-flex cursor-pointer items-center justify-center rounded-full border p-2 backdrop-blur-md transition-all md:hidden ${
                scrolled || !lightTopInk
                  ? "border-[#a1b18c]/30 bg-[#304e42]/75 text-[#f4f3ee] hover:bg-[#355a42]"
                  : "border-[#304e42]/20 bg-white/80 text-[#304e42] hover:bg-white"
              }`}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navbar Slider Drawer (animated slide-over for mobile view) */}
      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-50 transition-all duration-300 md:hidden ${
          menuOpen
            ? "pointer-events-auto visible"
            : "pointer-events-none invisible"
        }`}
      >
        <div
          onClick={() => setMenuOpen(false)}
          className={`fixed inset-0 bg-black/65 backdrop-blur-xs transition-opacity duration-300 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        <nav
          aria-label="Mobile navigation slider"
          className={`fixed bottom-0 right-0 top-0 z-10 flex w-[86vw] max-w-sm flex-col justify-between overflow-hidden border-l border-[#a1b18c]/25 bg-[#304e42] p-7 text-[#f4f3ee] shadow-2xl transition-transform duration-300 ease-out ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Decorative Bamboo & Salt Graphic Motifs inside Mobile Slider */}
          <BambooStalkDecor
            tone="dark"
            side="right"
            className="absolute -bottom-6 -right-8 h-64 w-44 opacity-25"
          />
          <SaltCrystalCluster
            tone="dark"
            className="absolute right-6 top-20 h-20 w-20 opacity-35"
          />

          <div className="relative z-10">
            <div className="flex items-center justify-between border-b border-[#dad7ce]/20 pb-5">
              <BamuLogo tone="light" />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="cursor-pointer rounded-full border border-[#dad7ce]/30 p-2 text-[#f4f3ee] transition-colors hover:bg-[#355a42]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <ul className="mt-7 space-y-3">
              {MOBILE_SLIDER_LINKS.map((link) => {
                const active =
                  pathname === link.href ||
                  (link.href !== "/" && pathname.startsWith(`${link.href}/`));
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-3 py-2 text-lg font-medium tracking-tight transition-colors ${
                        active
                          ? "bg-white/12 text-[#dad7ce]"
                          : "text-[#f4f3ee] hover:bg-white/8 hover:text-[#a1b18c]"
                      }`}
                    >
                      <span>{link.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="relative z-10 space-y-3 border-t border-[#dad7ce]/20 pt-5">
            <Link
              href="/inquiry"
              onClick={() => setMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#dad7ce] px-5 py-3 text-sm font-semibold text-[#304e42] transition-colors hover:bg-[#a1b18c]"
            >
              <Calendar className="h-4 w-4" />
              Book Inquiry Meeting
            </Link>

            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openCart();
              }}
              className="flex w-full cursor-pointer items-center justify-between rounded-full border border-[#a1b18c]/35 bg-[#355a42] px-5 py-3 text-sm font-semibold text-[#f4f3ee] transition-colors hover:bg-[#52805a]"
            >
              <span className="inline-flex items-center gap-2">
                <ShoppingBag className="h-4 w-4 text-[#a1b18c]" />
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
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#a1b18c]/35 px-5 py-2.5 text-xs font-medium text-[#dad7ce] transition-colors hover:bg-[#355a42]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Replay Bamboo Forest Intro
              </button>
            )}
          </div>
        </nav>
      </div>
    </>
  );
}
