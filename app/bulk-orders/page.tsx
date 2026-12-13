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
          <div className="rounded-3xl border border-[#304e42]/12 bg-white p-6 shadow-xs">
            <h2 className="text-lg font-semibold text-[#304e42]">
              Wholesale Volume Tiers
            </h2>
            <div className="mt-4 space-y-3.5">
              {BULK_TIERS.map((item) => (
                <div
                  key={item.tier}
                  className="rounded-2xl border border-[#304e42]/12 bg-[#f4f3ee] p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#304e42]">
                      {item.title}
                    </span>
                    <span className="rounded-full bg-[#dad7ce] px-2.5 py-0.5 text-xs font-semibold text-[#304e42]">
                      {item.tier}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#355a42]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Direct Contact Details */}
          <div className="rounded-3xl border border-[#a1b18c]/35 bg-[#304e42] p-6 text-[#f4f3ee]">
            <h2 className="text-lg font-semibold">Direct Wholesale Desk</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#dad7ce]">
              Need custom mesh sizing, recurring kiln schedules, or international
              freight quotes? Reach our team directly.
            </p>

            <ul className="mt-5 space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#a1b18c]" />
                <div>
                  <p className="text-xs text-[#a1b18c]">Phone / WhatsApp</p>
                  <p className="font-medium text-[#f4f3ee]">
                    {CONTACT_CONFIG.phoneDisplay}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#a1b18c]" />
                <div>
                  <p className="text-xs text-[#a1b18c]">Wholesale Email</p>
                  <p className="font-medium text-[#f4f3ee]">
                    {CONTACT_CONFIG.email}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#a1b18c]" />
                <div>
                  <p className="text-xs text-[#a1b18c]">Response Time</p>
                  <p className="font-medium">Within 24 business hours</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Package className="mt-0.5 h-4 w-4 shrink-0 text-[#a1b18c]" />
                <div>
                  <p className="text-xs text-[#a1b18c]">Bulk Formats</p>
                  <p className="font-medium">
                    1 kg Pouches • 5 kg Buckets • 25 kg Drums
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#a1b18c]" />
                <div>
                  <p className="text-xs text-[#a1b18c]">Shipping Coverage</p>
                  <p className="font-medium">
                    North America, Europe & Asia-Pacific
                  </p>
                </div>
              </li>
            </ul>

            <div className="mt-6 flex flex-col gap-2 border-t border-[#dad7ce]/20 pt-4 text-xs text-[#dad7ce]">
              <span className="inline-flex items-center gap-2">
                <FileCheck2 className="h-4 w-4 text-[#a1b18c]" />
                Batch COA, mineral profile & alkaline pH reports included
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#a1b18c]" />
                Lab-screened for zero heavy metals or microplastics
              </span>
            </div>

            <Link
              href="/inquiry"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#dad7ce] px-4 py-2.5 text-xs font-semibold text-[#304e42] transition-colors hover:bg-[#a1b18c]"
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
