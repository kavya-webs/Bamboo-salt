"use client";

import { useState } from "react";
import Link from "next/link";
import { CONTACT_CONFIG } from "@/lib/contactConfig";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Insights", href: "/insights" },
  { label: "FAQs", href: "/faqs" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Inquiry Meeting", href: "/inquiry" },
];

const PRODUCT_LINKS = [
  { label: "3X Bamboo Salt", href: "/products/3x-roasted-bamboo-salt" },
  { label: "6X Bamboo Salt", href: "/products/6x-roasted-bamboo-salt" },
  { label: "9X Bamboo Salt", href: "/products/9x-roasted-bamboo-salt" },
  { label: "12X Bamboo Salt", href: "/products/12x-roasted-bamboo-salt" },
];

const SOCIAL_LINKS = [
  { label: "WhatsApp", href: CONTACT_CONFIG.whatsappHref, external: true },
  { label: "Email", href: CONTACT_CONFIG.emailHref, external: false },
  { label: "Call Us", href: CONTACT_CONFIG.phoneHref, external: false },
  { label: "Bulk Desk", href: "/bulk-orders", external: false },
];

export default function RevealFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="relative z-0 overflow-hidden bg-[#0a2815] text-[#eef6e6] md:sticky md:bottom-0">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col px-5 pb-20 pt-9 sm:px-10 sm:pt-14 md:pb-4 md:pt-16">
        {/* Mobile Giant Brand Wordmark at Top */}
        <div className="mb-6 select-none text-center md:hidden">
          <span className="block font-black leading-[0.84] tracking-[-0.04em] text-[#8df542]/28 text-[18vw]">
            BAMU
          </span>
        </div>

        {/* Newsletter — Desktop Top-Left / Mobile Below Links */}
        <div className="order-3 mt-7 md:order-1 md:mb-14 md:mt-0">
          <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#f1f4ea] sm:text-sm sm:normal-case sm:tracking-normal">
            Subscribe to our newsletter
          </p>
          {subscribed ? (
            <p className="text-sm font-medium text-[#cbe970]">
              Thank you for joining the Bamu kiln journal.
            </p>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col gap-2.5 sm:max-w-md sm:flex-row"
            >
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="guest@example.com"
                className="w-full rounded-xl border border-[#8df542]/25 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/55 outline-none focus:border-[#8df542] sm:py-3"
              />
              <button
                type="submit"
                className="shrink-0 cursor-pointer rounded-xl bg-[#8df542] px-7 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#082412] transition-colors hover:bg-[#ffd966] sm:py-3"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>

        {/* 3 Link Columns (Mobile: clean 2-col Navigation + Connect, compact 2x2 Roasts below; Desktop: 3 equal cols) */}
        <div className="order-2 grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-3 md:gap-12">
          <div>
            <h3 className="border-b border-white/20 pb-2 text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Navigation
            </h3>
            <ul className="mt-3 space-y-2 text-[13px] text-[#dce2d4] sm:text-sm md:mt-4 md:space-y-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#cbe970]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="order-3 col-span-2 md:order-2 md:col-span-1">
            <h3 className="border-b border-white/20 pb-2 text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Roasts
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-[13px] text-[#dce2d4] sm:text-sm md:mt-4 md:grid-cols-1 md:gap-0 md:space-y-2.5">
              {PRODUCT_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#cbe970]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="order-2 md:order-3">
            <h3 className="border-b border-white/20 pb-2 text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Connect
            </h3>
            <ul className="mt-3 space-y-2 text-[13px] text-[#dce2d4] sm:text-sm md:mt-4 md:space-y-2.5">
              {SOCIAL_LINKS.map((item) => (
                <li key={item.label}>
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-[#cbe970]"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-[#cbe970]"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Mobile Copyright — padded above fixed bottom-right Connect button */}
        <p className="order-4 mt-7 pr-24 text-left text-xs text-[#b8c3b1] md:hidden">
          Copyright &copy; 2026 Bamu. All Rights Reserved.
        </p>

        {/* Desktop Giant Edge-to-Edge BAMU Wordmark (matches desktop screenshot) */}
        <div className="order-4 mt-10 hidden select-none overflow-hidden md:block">
          <span className="block text-center font-black leading-[0.82] tracking-[-0.04em] text-[#8df542]/22 text-[23vw]">
            BAMU
          </span>
        </div>
      </div>
    </footer>
  );
}
