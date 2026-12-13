import type { Metadata } from "next";
import Link from "next/link";
import {
  Calendar,
  Clock,
  FileCheck2,
  Mail,
  MapPin,
  Package,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { BambooNodeDivider } from "@/components/BambooSaltMotifs";
import BulkInquiryForm from "@/components/BulkInquiryForm";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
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
    <PageShell topTheme="dark">
      <PageHero
        eyebrow="Wholesale & Trade Desk"
        title="Bulk Orders & Commercial Bamboo Salt Supply"
        description="Direct kiln-to-kitchen supply for culinary teams, herbalists, wellness clinics, and specialty grocers across 3X, 6X, 9X, and 12X Bamboo Salt in Powder and Granules."
      />

      {/* Main Content Grid */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-14 sm:px-8">
        <BambooNodeDivider className="mb-10" />
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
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

            <Link
              href="/inquiry"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#e8cd8b] px-4 py-2.5 text-xs font-semibold text-[#09160d] transition-colors hover:bg-[#cbe970]"
            >
              <Calendar className="h-4 w-4" />
              Book Trade Consultation via Calendly
            </Link>
          </div>
        </div>

        {/* Right Inquiry Form */}
        <div className="lg:col-span-7">
          <BulkInquiryForm />
        </div>
        </div>
      </main>
    </PageShell>
  );
}
