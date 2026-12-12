"use client";

import { useState } from "react";
import { Check, CheckCircle2, Loader2, Send } from "lucide-react";

const VARIANT_OPTIONS = [
  "3X Roasted — Powder",
  "3X Roasted — Granules",
  "6X Roasted — Powder",
  "6X Roasted — Granules",
  "9X Roasted (Purple) — Powder",
  "9X Roasted (Purple) — Granules",
  "12X Roasted (Sovereign) — Powder",
  "12X Roasted (Sovereign) — Granules",
];

const VOLUME_TIERS = [
  "5 – 20 kg (Starter Wholesale)",
  "20 – 100 kg (Commercial Batch)",
  "100+ kg (Kiln / Container Allocation)",
];

const PACKAGING_OPTIONS = [
  "1 kg Sealed Foil Pouches",
  "5 kg Food-Grade Buckets",
  "25 kg Bulk Export Drums",
  "150g / 300g Retail Case Packs",
];

interface SubmittedSummary {
  referenceId: string;
  contactName: string;
  companyName: string;
  phone: string;
  email: string;
  variants: string[];
  volumeTier: string;
}

export default function BulkInquiryForm() {
  const [contactName, setContactName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [selectedVariants, setSelectedVariants] = useState<string[]>([
    "3X Roasted — Powder",
    "9X Roasted (Purple) — Granules",
  ]);
  const [volumeTier, setVolumeTier] = useState(VOLUME_TIERS[0]);
  const [packagingType, setPackagingType] = useState(PACKAGING_OPTIONS[0]);
  const [destination, setDestination] = useState("");
  const [requestSampleKit, setRequestSampleKit] = useState(true);
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedSummary | null>(null);

  const toggleVariant = (label: string) => {
    setSelectedVariants((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (selectedVariants.length === 0) {
      setErrorMsg("Please select at least one Bamboo Salt roast and form.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/bulk-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contactName,
          companyName,
          phone,
          email,
          selectedVariants,
          volumeTier,
          packagingType,
          destination,
          requestSampleKit,
          notes,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        referenceId?: string;
        error?: string;
      };

      if (!res.ok || !data.ok || !data.referenceId) {
        setErrorMsg(data.error ?? "Unable to submit inquiry. Please try again.");
        return;
      }

      setSubmitted({
        referenceId: data.referenceId,
        contactName,
        companyName,
        phone,
        email,
        variants: selectedVariants,
        volumeTier,
      });
    } catch {
      setErrorMsg("Network error while sending inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(null);
    setErrorMsg(null);
    setNotes("");
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-[#4c881c]/25 bg-white p-8 shadow-sm sm:p-10">
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#e3efc9] text-[#284c0e]">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4c881c]">
          Bulk Inquiry Received
        </span>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#14230d] sm:text-3xl">
          Thank You, {submitted.contactName}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#4c5d41]">
          Our wholesale kiln desk has logged inquiry{" "}
          <strong className="text-[#14230d]">{submitted.referenceId}</strong>{" "}
          for <strong>{submitted.companyName}</strong>. We will reach out via{" "}
          <strong className="text-[#14230d]">{submitted.phone}</strong>
          {submitted.email ? (
            <>
              {" "}
              and <strong className="text-[#14230d]">{submitted.email}</strong>
            </>
          ) : null}{" "}
          within 24 business hours.
        </p>

        <div className="mt-6 rounded-2xl bg-[#f5f3e8] p-5 text-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#3b6e12]">
            Requested Selection ({submitted.volumeTier})
          </p>
          <ul className="mt-2.5 flex flex-wrap gap-2">
            {submitted.variants.map((item) => (
              <li
                key={item}
                className="rounded-full bg-white px-3 py-1 text-xs font-medium text-[#14230d] ring-1 ring-[#14230d]/10"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="mt-7 cursor-pointer rounded-full bg-[#0c1907] px-6 py-3 text-sm font-semibold text-[#f6efcb] transition-colors hover:bg-[#1e3a12]"
        >
          Submit Another Bulk Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-3xl border border-[#14230d]/12 bg-white p-6 shadow-sm sm:p-8"
    >
      <div>
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4c881c]">
          Wholesale & Commercial Quote
        </span>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#14230d]">
          Request a Bulk Order Quote
        </h2>
        <p className="mt-1.5 text-sm text-[#4c5d41]">
          Select your preferred roasts, forms (Powder or Granules), and
          estimated kiln batch volume.
        </p>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="rounded-2xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-900"
        >
          {errorMsg}
        </div>
      )}

      {/* Contact & Company */}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-1.5 text-sm">
          <span className="font-medium text-[#2e4819]">Full Name *</span>
          <input
            required
            type="text"
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            placeholder="Min-ji Park"
            className="w-full rounded-xl border border-[#14230d]/15 bg-[#faf8f0] px-3.5 py-2.5 text-sm outline-none focus:border-[#4c881c]"
          />
        </label>

        <label className="block space-y-1.5 text-sm">
          <span className="font-medium text-[#2e4819]">
            Company / Brand Name *
          </span>
          <input
            required
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Verdant Table Collective"
            className="w-full rounded-xl border border-[#14230d]/15 bg-[#faf8f0] px-3.5 py-2.5 text-sm outline-none focus:border-[#4c881c]"
          />
        </label>

        <label className="block space-y-1.5 text-sm">
          <span className="font-medium text-[#2e4819]">
            Phone / WhatsApp *
          </span>
          <input
            required
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 (555) 234-8910"
            className="w-full rounded-xl border border-[#14230d]/15 bg-[#faf8f0] px-3.5 py-2.5 text-sm outline-none focus:border-[#4c881c]"
          />
        </label>

        <label className="block space-y-1.5 text-sm">
          <span className="font-medium text-[#2e4819]">
            Email (Optional)
          </span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="purchasing@company.com"
            className="w-full rounded-xl border border-[#14230d]/15 bg-[#faf8f0] px-3.5 py-2.5 text-sm outline-none focus:border-[#4c881c]"
          />
        </label>
      </div>

      {/* Destination */}
      <label className="block space-y-1.5 text-sm">
        <span className="font-medium text-[#2e4819]">
          Delivery City & Country *
        </span>
        <input
          required
          type="text"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          placeholder="Seattle, USA"
          className="w-full rounded-xl border border-[#14230d]/15 bg-[#faf8f0] px-3.5 py-2.5 text-sm outline-none focus:border-[#4c881c]"
        />
      </label>

      {/* Roasts & Forms Multi-select */}
      <div className="space-y-2.5">
        <span className="block text-sm font-medium text-[#2e4819]">
          Products & Forms Needed *
        </span>
        <div className="grid gap-2 sm:grid-cols-2">
          {VARIANT_OPTIONS.map((variant) => {
            const active = selectedVariants.includes(variant);
            return (
              <button
                key={variant}
                type="button"
                onClick={() => toggleVariant(variant)}
                aria-pressed={active}
                className={`flex cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all ${
                  active
                    ? "border-[#0c1907] bg-[#0c1907] text-[#f6efcb]"
                    : "border-[#14230d]/15 bg-[#faf8f0] text-[#3a4f2d] hover:border-[#4c881c]"
                }`}
              >
                <span>{variant}</span>
                {active && <Check className="h-3.5 w-3.5 text-[#cbe970]" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Volume & Packaging */}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-1.5 text-sm">
          <span className="font-medium text-[#2e4819]">
            Estimated Order Volume
          </span>
          <select
            value={volumeTier}
            onChange={(e) => setVolumeTier(e.target.value)}
            className="w-full rounded-xl border border-[#14230d]/15 bg-[#faf8f0] px-3.5 py-2.5 text-sm outline-none focus:border-[#4c881c]"
          >
            {VOLUME_TIERS.map((tier) => (
              <option key={tier} value={tier}>
                {tier}
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-1.5 text-sm">
          <span className="font-medium text-[#2e4819]">
            Preferred Bulk Packaging
          </span>
          <select
            value={packagingType}
            onChange={(e) => setPackagingType(e.target.value)}
            className="w-full rounded-xl border border-[#14230d]/15 bg-[#faf8f0] px-3.5 py-2.5 text-sm outline-none focus:border-[#4c881c]"
          >
            {PACKAGING_OPTIONS.map((pack) => (
              <option key={pack} value={pack}>
                {pack}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Sample Kit Checkbox */}
      <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-[#14230d]/10 bg-[#f5f3e8] p-4">
        <input
          type="checkbox"
          checked={requestSampleKit}
          onChange={(e) => setRequestSampleKit(e.target.checked)}
          className="mt-0.5 h-4 w-4 accent-[#0c1907]"
        />
        <span className="text-xs leading-relaxed text-[#2c3f21] sm:text-sm">
          <strong className="text-[#14230d]">
            Include 3X / 6X / 9X Tasting & Texture Sample Kit
          </strong>{" "}
          (Powder & Granules sampler + lab COA & alkaline pH sheet)
        </span>
      </label>

      {/* Notes */}
      <label className="block space-y-1.5 text-sm">
        <span className="font-medium text-[#2e4819]">
          Project Notes / Custom Requirements
        </span>
        <textarea
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Tell us about your target delivery timeline, recurring monthly demand, private-label needs, or culinary applications..."
          className="w-full rounded-xl border border-[#14230d]/15 bg-[#faf8f0] px-3.5 py-2.5 text-sm outline-none focus:border-[#4c881c]"
        />
      </label>

      <button
        type="submit"
        disabled={submitting}
        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0c1907] px-6 py-4 text-sm font-semibold text-[#f6efcb] shadow-md transition-all hover:bg-[#1e3a12] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin text-[#cbe970]" />
            Submitting Inquiry...
          </>
        ) : (
          <>
            <Send className="h-4 w-4 text-[#cbe970]" />
            Submit Bulk Order Inquiry
          </>
        )}
      </button>
    </form>
  );
}
