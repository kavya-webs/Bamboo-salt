import type { Metadata } from "next";
import Link from "next/link";
import {
  CalendarCheck2,
  CheckCircle2,
  FlaskConical,
  PackageCheck,
  ShieldCheck,
} from "lucide-react";
import { BambooNodeDivider } from "@/components/BambooSaltMotifs";
import InquiryCalendlyFlow from "@/components/InquiryCalendlyFlow";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import { CONTACT_CONFIG } from "@/lib/contactConfig";

export const metadata: Metadata = {
  title: "Book a Consultation & Inquiry — Bamu Bamboo Salt",
  description:
    "Submit your contact details and schedule a live Calendly consultation with Bamu for wholesale bamboo salt orders, sample kits, and custom sourcing.",
};

const EXPECTATIONS = [
  {
    icon: PackageCheck,
    title: "Complimentary Roast Comparisons",
    desc: "Compare 3X, 6X, 9X, and 12X Bamboo Salt in Powder vs. Granules with our sourcing specialists.",
  },
  {
    icon: FlaskConical,
    title: "Mineral Assays & COAs",
    desc: "Receive batch-specific alkaline pH documentation, sieve sizing specs, and lab purity verification.",
  },
  {
    icon: ShieldCheck,
    title: "Volume & Private-Label Planning",
    desc: "Tailored scheduling from 5 kg test batches to 100+ kg kiln allocations and global freight quotes.",
  },
];

export default function InquiryPage() {
  return (
    <PageShell topTheme="dark">
      <PageHero
        eyebrow="Trade & Partnership Concierge"
        title="Schedule Your Bamboo Salt Consultation"
        description="Complete your details—name, company, phone number, and website—to unlock live Calendly meeting booking with our specialist desk."
        backgroundImage="/images/product-12x.webp"
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-14 sm:px-8 sm:py-16">
        <BambooNodeDivider className="mb-10" />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Context & Expectations */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-3xl border border-[#304e42]/15 bg-white p-6 shadow-xs">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#dad7ce] px-3 py-1 text-xs font-semibold text-[#304e42]">
                <CalendarCheck2 className="h-3.5 w-3.5" />
                20-Minute Strategy Call
              </div>

              <h2 className="mt-3 text-xl font-semibold text-[#304e42]">
                What We Cover Together
              </h2>

              <div className="mt-5 space-y-4">
                {EXPECTATIONS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#304e42] text-[#dad7ce]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-[#304e42]">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#355a42]">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-3xl border border-[#a1b18c]/35 bg-[#304e42] p-6 text-[#f4f3ee]">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#a1b18c]">
                <CheckCircle2 className="h-4 w-4" />
                Need Immediate Pricing?
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#dad7ce]">
                Prefer to send a written bulk RFQ or reach us directly on
                WhatsApp? Visit our Wholesale Desk or Contact page anytime.
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <Link
                  href="/bulk-orders"
                  className="rounded-full bg-[#dad7ce] px-4 py-2 text-xs font-semibold text-[#304e42] transition-colors hover:bg-[#a1b18c]"
                >
                  Bulk Order Form
                </Link>
                <a
                  href={CONTACT_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[#dad7ce]/35 px-4 py-2 text-xs font-semibold text-[#f4f3ee] transition-colors hover:bg-white/10"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>
          </aside>

          {/* Right Form -> Calendly Unlock Flow */}
          <div className="lg:col-span-8">
            <InquiryCalendlyFlow />
          </div>
        </div>
      </main>
    </PageShell>
  );
}
