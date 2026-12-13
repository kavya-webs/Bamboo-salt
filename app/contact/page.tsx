import type { Metadata } from "next";
import Link from "next/link";
import {
  Building2,
  Calendar,
  Clock,
  Flame,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { BambooNodeDivider } from "@/components/BambooSaltMotifs";
import ContactQuickForm from "@/components/ContactQuickForm";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import { CONTACT_CONFIG } from "@/lib/contactConfig";

export const metadata: Metadata = {
  title: "Contact Us — Bamu Bamboo Salt",
  description:
    "Connect with Bamu Bamboo Salt offices, wholesale & trade desk, kiln sourcing specialists, or schedule a meeting via Calendly.",
};

const DEPARTMENTS = [
  {
    icon: Phone,
    label: "Direct Phone Line",
    value: CONTACT_CONFIG.phoneDisplay,
    sub: CONTACT_CONFIG.hours,
    href: CONTACT_CONFIG.phoneHref,
    cta: "Call Now",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp Trade Desk",
    value: "Instant Chat & Sample Tracking",
    sub: "Direct wholesale & product guidance",
    href: CONTACT_CONFIG.whatsappHref,
    cta: "Open WhatsApp",
    external: true,
  },
  {
    icon: Mail,
    label: "Wholesale & Distribution",
    value: CONTACT_CONFIG.email,
    sub: "Retail stockists, spas & bulk quotes",
    href: CONTACT_CONFIG.emailHref,
    cta: "Send Email",
  },
  {
    icon: Mail,
    label: "Customer Concierge",
    value: CONTACT_CONFIG.supportEmail,
    sub: "Order inquiries & daily ritual guidance",
    href: `mailto:${CONTACT_CONFIG.supportEmail}`,
    cta: "Email Support",
  },
];

export default function ContactPage() {
  return (
    <PageShell topTheme="dark">
      <PageHero
        eyebrow="Company Contacts"
        title="Connect with Bamu Bamboo Salt"
        description="Reach our headquarters, trade & wholesale desk, and customer concierge directly—or book a scheduled Calendly consultation."
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-14 sm:px-8 sm:py-16">
        <BambooNodeDivider className="mb-10" />

        {/* Contact Channel Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DEPARTMENTS.map((dept) => {
            const Icon = dept.icon;
            return (
              <a
                key={dept.label}
                href={dept.href}
                target={dept.external ? "_blank" : undefined}
                rel={dept.external ? "noopener noreferrer" : undefined}
                className="group flex flex-col justify-between rounded-3xl border border-[#14230d]/12 bg-white p-6 shadow-xs transition-all hover:-translate-y-1 hover:border-[#4c881c]/45 hover:shadow-md"
              >
                <div>
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#09160d] text-[#e8cd8b]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#4c6930]">
                    {dept.label}
                  </p>
                  <p className="mt-1.5 break-all text-sm font-semibold text-[#14230d]">
                    {dept.value}
                  </p>
                  <p className="mt-1 text-xs text-[#566b46]">{dept.sub}</p>
                </div>

                <span className="mt-5 inline-flex items-center text-xs font-semibold text-[#2d5715] group-hover:underline">
                  {dept.cta} &rarr;
                </span>
              </a>
            );
          })}
        </div>

        {/* Form + Corporate Addresses */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-[#d8b36a]/25 bg-[#09160d] p-7 text-[#f7f3da]">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e8cd8b]">
                Locations & Kilns
              </span>
              <h2 className="mt-2 text-2xl font-semibold">
                Headquarters & Sourcing Hubs
              </h2>

              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex items-start gap-3">
                  <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-[#e8cd8b]" />
                  <div>
                    <p className="font-semibold text-[#f7f3da]">
                      North America Distribution Office
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#b9c6a3]">
                      {CONTACT_CONFIG.headquarters}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Flame className="mt-0.5 h-5 w-5 shrink-0 text-[#cbe970]" />
                  <div>
                    <p className="font-semibold text-[#f7f3da]">
                      Traditional Pinewood Kilns
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#b9c6a3]">
                      {CONTACT_CONFIG.kilnOrigin}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#e8cd8b]" />
                  <div>
                    <p className="font-semibold text-[#f7f3da]">
                      Press & Media Desk
                    </p>
                    <p className="mt-0.5 text-xs text-[#b9c6a3]">
                      {CONTACT_CONFIG.pressEmail}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#e8cd8b]" />
                  <div>
                    <p className="font-semibold text-[#f7f3da]">Office Hours</p>
                    <p className="mt-0.5 text-xs text-[#b9c6a3]">
                      {CONTACT_CONFIG.hours}
                    </p>
                  </div>
                </li>
              </ul>

              <div className="mt-7 border-t border-white/15 pt-5">
                <p className="text-xs text-[#cdd6c0]">
                  Prefer a live video walkthrough with our trade team?
                </p>
                <Link
                  href="/inquiry"
                  className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#e8cd8b] px-5 py-2.5 text-xs font-semibold text-[#09160d] transition-colors hover:bg-[#cbe970]"
                >
                  <Calendar className="h-4 w-4" />
                  Book Meeting via Calendly
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactQuickForm />
          </div>
        </div>
      </main>
    </PageShell>
  );
}
