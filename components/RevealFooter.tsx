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
    <footer className="sticky bottom-0 z-0 overflow-hidden bg-[#304e42] text-[#dad7ce]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col px-6 pb-20 pt-12 sm:px-10 sm:pt-16 md:pb-4">
        {/* Mobile Giant Brand Wordmark at Top (matches mobile screenshot) */}
        <div className="mb-10 select-none text-center md:hidden">
          <span className="block font-black leading-[0.85] tracking-[-0.04em] text-[#52805a]/55 text-[22vw]">
            BAMU
          </span>
        </div>

        {/* Newsletter — Desktop Top-Left / Mobile Below Links */}
        <div className="order-3 mt-10 md:order-1 md:mb-14 md:mt-0">
          <p className="mb-3 text-sm font-medium text-[#f4f3ee]">
            Subscribe to our newsletter
          </p>
          {subscribed ? (
            <p className="text-sm font-medium text-[#a1b18c]">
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
                className="w-full border border-[#dad7ce]/30 bg-transparent px-4 py-3 text-sm text-[#f4f3ee] placeholder:text-[#dad7ce]/55 outline-none focus:border-[#a1b18c]"
              />
              <button
                type="submit"
                className="shrink-0 cursor-pointer bg-[#52805a] px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#f4f3ee] transition-colors hover:bg-[#355a42]"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>

        {/* 3 Link Columns (Mobile: Navigation + Connect 2-col, Roasts below; Desktop: 3 cols) */}
        <div className="order-2 grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-3 md:gap-12">
          <div>
            <h3 className="border-b border-[#dad7ce]/25 pb-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#f4f3ee]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#dad7ce]">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#a1b18c]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="order-3 col-span-2 md:order-2 md:col-span-1">
            <h3 className="border-b border-[#dad7ce]/25 pb-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#f4f3ee]">
              Roasts
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#dad7ce]">
              {PRODUCT_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#a1b18c]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="order-2 md:order-3">
            <h3 className="border-b border-[#dad7ce]/25 pb-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#f4f3ee]">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#dad7ce]">
              {SOCIAL_LINKS.map((item) => (
                <li key={item.label}>
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-[#a1b18c]"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-[#a1b18c]"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Mobile Copyright */}
        <p className="order-4 mt-10 text-center text-xs text-[#a1b18c] md:hidden">
          Copyright &copy; 2026 Bamu. All Rights Reserved.
        </p>

        {/* Desktop Giant Edge-to-Edge BAMU Wordmark (matches desktop screenshot) */}
        <div className="order-4 mt-10 hidden select-none overflow-hidden md:block">
          <span className="block text-center font-black leading-[0.82] tracking-[-0.04em] text-[#52805a]/55 text-[23vw]">
            BAMU
          </span>
        </div>
      </div>
    </footer>
  );
}
