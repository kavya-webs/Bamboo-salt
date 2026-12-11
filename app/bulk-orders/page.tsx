import type { Metadata } from "next";
import Image from "next/image";
import {
  Clock,
  FileCheck2,
  Mail,
  MapPin,
  Package,
  Phone,
  ShieldCheck,
} from "lucide-react";
import BulkInquiryForm from "@/components/BulkInquiryForm";
import SiteFooter from "@/components/SiteFooter";
import SiteNavbar from "@/components/SiteNavbar";
import { CONTACT_CONFIG } from "@/lib/contactConfig";

export const metadata: Metadata = {
  title: "Bulk Orders & Wholesale Contact — Bamu Bamboo Salt",
  description:
    "Inquire for wholesale and bulk quantities of Bamu 3X, 6X, and 9X Roasted Bamboo Salt in Powder or Granules.",
};

const BULK_TIERS = [
  {
    tier: "5 – 20 kg",
    title: "Starter Wholesale",
    desc: "Ideal for boutique apothecaries, chefs, and wellness studios testing 3X, 6X, and 9X across both forms.",
  },
  {
    tier: "20 – 100 kg",
    title: "Commercial Kitchen & Clinic",
    desc: "Volume pricing with sealed 1 kg foil pouches or 5 kg food-grade buckets and scheduled kiln dispatch.",
  },
  {
    tier: "100+ kg",
    title: "Dedicated Kiln Allocation",
    desc: "Custom roast batches, export drums, private-label support, and full laboratory mineral COA documentation.",
  },
];

export default function BulkOrdersPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#faf8f0] text-[#14230d]">
      <SiteNavbar />

      {/* Bamboo Forest Hero */}
      <section className="relative overflow-hidden bg-[#0c1907] py-16 text-[#f7f3da] sm:py-20">
        <div className="absolute inset-0">
          <Image
            src="/images/forest-backdrop.webp"
            alt="Sunlit emerald bamboo forest"
            fill
            sizes="100vw"
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0c1907]/70 to-[#0c1907]" />
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#cbe970]/30 bg-[#14290b]/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#cbe970]">
            Wholesale & Trade Desk
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">
            Bulk Orders & Commercial Bamboo Salt Supply
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#cdd4be] sm:text-base">
            Direct kiln-to-kitchen supply for culinary teams, herbalists,
            wellness clinics, specialty grocers, and food makers. Available
            across <strong>3X</strong>, <strong>6X</strong>, and{" "}
            <strong>9X Roasted Bamboo Salt</strong> in both{" "}
            <strong>Powder</strong> and <strong>Granules</strong>.
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <main className="mx-auto grid w-full max-w-6xl flex-1 gap-10 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:items-start">
        {/* Left Info Column */}
        <div className="space-y-6 lg:col-span-5">
          {/* Volume Tiers */}
          <div className="rounded-3xl border border-[#14230d]/10 bg-white p-6 shadow-xs">
            <h2 className="text-lg font-semibold text-[#14230d]">
              Wholesale Volume Tiers
            </h2>
            <div className="mt-4 space-y-3.5">
              {BULK_TIERS.map((item) => (
                <div
                  key={item.tier}
                  className="rounded-2xl border border-[#14230d]/10 bg-[#faf8f0] p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#14230d]">
                      {item.title}
                    </span>
                    <span className="rounded-full bg-[#e3efc9] px-2.5 py-0.5 text-xs font-semibold text-[#284c0e]">
                      {item.tier}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4c5d41]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Direct Contact Details */}
          <div className="rounded-3xl border border-[#cbe970]/20 bg-[#0c1907] p-6 text-[#f7f3da]">
            <h2 className="text-lg font-semibold">Direct Wholesale Desk</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#b9c6a3]">
              Need custom mesh sizing, recurring kiln schedules, or international
              freight quotes? Reach our team directly.
            </p>

            <ul className="mt-5 space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#cbe970]" />
                <div>
                  <p className="text-xs text-[#9ba889]">Phone / WhatsApp</p>
                  <p className="font-medium text-[#f6efcb]">
                    {CONTACT_CONFIG.phoneDisplay}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#cbe970]" />
                <div>
                  <p className="text-xs text-[#9ba889]">Wholesale Email</p>
                  <p className="font-medium text-[#f6efcb]">
                    {CONTACT_CONFIG.email}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#cbe970]" />
                <div>
                  <p className="text-xs text-[#9ba889]">Response Time</p>
                  <p className="font-medium">Within 24 business hours</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Package className="mt-0.5 h-4 w-4 shrink-0 text-[#cbe970]" />
                <div>
                  <p className="text-xs text-[#9ba889]">Bulk Formats</p>
                  <p className="font-medium">
                    1 kg Pouches • 5 kg Buckets • 25 kg Drums
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#cbe970]" />
                <div>
                  <p className="text-xs text-[#9ba889]">Shipping Coverage</p>
                  <p className="font-medium">
                    North America, Europe & Asia-Pacific
                  </p>
                </div>
              </li>
            </ul>

            <div className="mt-6 flex flex-col gap-2 border-t border-[#cbe970]/15 pt-4 text-xs text-[#cdd4be]">
              <span className="inline-flex items-center gap-2">
                <FileCheck2 className="h-4 w-4 text-[#cbe970]" />
                Batch COA, mineral profile & alkaline pH reports included
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#cbe970]" />
                Lab-screened for zero heavy metals or microplastics
              </span>
            </div>
          </div>
        </div>

        {/* Right Inquiry Form */}
        <div className="lg:col-span-7">
          <BulkInquiryForm />
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
