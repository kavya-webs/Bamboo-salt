"use client";

import { useEffect, useRef, useState } from "react";
import { Mail, MessageCircle, Phone, X } from "lucide-react";
import { CONTACT_CONFIG } from "@/lib/contactConfig";

export default function FloatingContactFab() {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleOutsideClick);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const actions = [
    {
      label: "WhatsApp",
      sub: "Chat instantly",
      href: CONTACT_CONFIG.whatsappHref,
      external: true,
      icon: MessageCircle,
      iconBg: "bg-[#25D366] text-white",
    },
    {
      label: "Email",
      sub: CONTACT_CONFIG.email,
      href: CONTACT_CONFIG.emailHref,
      external: false,
      icon: Mail,
      iconBg: "bg-[#cbe970] text-[#0c1907]",
    },
    {
      label: "Call",
      sub: CONTACT_CONFIG.phoneDisplay,
      href: CONTACT_CONFIG.phoneHref,
      external: false,
      icon: Phone,
      iconBg: "bg-[#f6efcb] text-[#0c1907]",
    },
  ];

  return (
    <div
      ref={wrapperRef}
      className="floating-contact-fab fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5 transition-opacity duration-300 sm:bottom-6 sm:right-6"
    >
      {open && (
        <div
          role="menu"
          aria-label="Quick contact options"
          className="flex flex-col gap-2 rounded-2xl border border-[#cbe970]/25 bg-[#0c1907]/95 p-2.5 text-[#f7f3da] shadow-2xl backdrop-blur-md"
        >
          {actions.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                role="menuitem"
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-xl px-3 py-2 text-left transition-colors hover:bg-[#193310]"
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${item.iconBg}`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="pr-2">
                  <span className="block text-xs font-semibold text-[#f7f3da]">
                    {item.label}
                  </span>
                  <span className="block text-[11px] text-[#b9c6a3]">
                    {item.sub}
                  </span>
                </span>
              </a>
            );
          })}
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? "Close contact menu" : "Connect with Bamu"}
        className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#cbe970]/45 bg-[#0c1907] px-4 py-3 text-xs font-semibold text-[#f6efcb] shadow-xl transition-all hover:border-[#cbe970] hover:bg-[#162d0d] active:scale-95 sm:text-sm"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#cbe970] text-[#0c1907]">
          {open ? (
            <X className="h-3.5 w-3.5" />
          ) : (
            <MessageCircle className="h-3.5 w-3.5" />
          )}
        </span>
        <span>{open ? "Close" : "Connect"}</span>
      </button>
    </div>
  );
}
