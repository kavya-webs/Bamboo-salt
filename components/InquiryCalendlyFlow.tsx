"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import {
  ArrowRight,
  Building2,
  Calendar,
  CalendarCheck2,
  CheckCircle2,
  Clock,
  Edit3,
  ExternalLink,
  Globe,
  Loader2,
  Mail,
  Phone,
  Sparkles,
  User,
} from "lucide-react";
import { CONTACT_CONFIG } from "@/lib/contactConfig";

interface LeadFormState {
  name: string;
  company: string;
  phone: string;
  website: string;
  email: string;
  topic: string;
  notes: string;
}

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (opts: {
        url: string;
        parentElement: HTMLElement;
        prefill?: {
          name?: string;
          email?: string;
          customAnswers?: Record<string, string>;
        };
      }) => void;
    };
  }
}

const TOPICS = [
  "Wholesale & Trade Supply (3X / 6X / 9X / 12X)",
  "Private Label & Custom Packaging",
  "Culinary / Beverage Formulation Tasting",
  "Distribution Partnership",
];

const TIME_SLOTS = ["09:30 AM PST", "11:00 AM PST", "02:00 PM PST", "04:15 PM PST"];

function buildUpcomingWeekdays(): { key: string; day: string; date: string }[] {
  const days: { key: string; day: string; date: string }[] = [];
  const cursor = new Date();
  while (days.length < 5) {
    cursor.setDate(cursor.getDate() + 1);
    const weekday = cursor.getDay();
    if (weekday === 0 || weekday === 6) continue;
    days.push({
      key: cursor.toISOString().slice(0, 10),
      day: cursor.toLocaleDateString("en-US", { weekday: "short" }),
      date: cursor.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    });
  }
  return days;
}

export default function InquiryCalendlyFlow() {
  const [form, setForm] = useState<LeadFormState>({
    name: "",
    company: "",
    phone: "",
    website: "",
    email: "",
    topic: TOPICS[0],
    notes: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [referenceId, setReferenceId] = useState<string | null>(null);
  const [calendlyUnlocked, setCalendlyUnlocked] = useState(false);
  const [calendlyLoaded, setCalendlyLoaded] = useState(false);

  const [upcomingDays, setUpcomingDays] = useState<
    { key: string; day: string; date: string }[]
  >([]);
  const [selectedDay, setSelectedDay] = useState("");
  const [selectedTime, setSelectedTime] = useState(TIME_SLOTS[1]);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const hasLiveCalendlyUrl = Boolean(CONTACT_CONFIG.calendlyUrl);
  const widgetContainerRef = useRef<HTMLDivElement>(null);

  const normalizedWebsite = form.website.trim()
    ? /^https?:\/\//i.test(form.website.trim())
      ? form.website.trim()
      : `https://${form.website.trim()}`
    : "";

  const prefilledCalendlyUrl = (() => {
    if (!hasLiveCalendlyUrl) return "";
    const params = new URLSearchParams();
    if (form.name.trim()) params.set("name", form.name.trim());
    if (form.email.trim()) params.set("email", form.email.trim());
    const contextAnswer = [
      form.company.trim() && `Company: ${form.company.trim()}`,
      form.phone.trim() && `Phone: ${form.phone.trim()}`,
      normalizedWebsite && `Website: ${normalizedWebsite}`,
      form.topic && `Focus: ${form.topic}`,
    ]
      .filter(Boolean)
      .join(" | ");
    if (contextAnswer) params.set("a1", contextAnswer);
    const separator = CONTACT_CONFIG.calendlyUrl.includes("?") ? "&" : "?";
    return `${CONTACT_CONFIG.calendlyUrl}${separator}${params.toString()}`;
  })();

  useEffect(() => {
    if (
      !hasLiveCalendlyUrl ||
      !calendlyUnlocked ||
      !calendlyLoaded ||
      !widgetContainerRef.current
    ) {
      return;
    }

    const container = widgetContainerRef.current;
    container.innerHTML = "";

    if (window.Calendly?.initInlineWidget) {
      window.Calendly.initInlineWidget({
        url: prefilledCalendlyUrl,
        parentElement: container,
        prefill: {
          name: form.name.trim(),
          email: form.email.trim() || undefined,
          customAnswers: {
            a1: `${form.company.trim()} | ${form.phone.trim()} | ${normalizedWebsite}`,
          },
        },
      });
    }
  }, [
    hasLiveCalendlyUrl,
    calendlyUnlocked,
    calendlyLoaded,
    prefilledCalendlyUrl,
    form.name,
    form.email,
    form.company,
    form.phone,
    normalizedWebsite,
  ]);

  const handleUnlockCalendly = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          website: normalizedWebsite,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        referenceId?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setErrorMsg(
          data.error ||
            "Please enter your name, company, phone number, and website."
        );
        return;
      }

      setReferenceId(data.referenceId ?? "BAMU-INQ");
      const generatedDays = buildUpcomingWeekdays();
      setUpcomingDays(generatedDays);
      setSelectedDay((prev) => prev || (generatedDays[0]?.key ?? ""));
      setCalendlyUnlocked(true);
      if (typeof window !== "undefined" && window.Calendly) {
        setCalendlyLoaded(true);
      }
    } catch {
      setErrorMsg("Unable to save inquiry details. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const selectedDayObj =
    upcomingDays.find((d) => d.key === selectedDay) ?? upcomingDays[0];

  return (
    <div className="space-y-8">
      {hasLiveCalendlyUrl && (
        <Script
          src="https://assets.calendly.com/assets/external/widget.js"
          strategy="afterInteractive"
          onLoad={() => setCalendlyLoaded(true)}
        />
      )}

      {/* Two-step progress bar */}
      <div className="grid grid-cols-2 gap-3 rounded-2xl border border-[#304e42]/12 bg-white p-3 shadow-xs">
        <div
          className={`flex items-center gap-3 rounded-xl px-4 py-3 ${
            !calendlyUnlocked
              ? "bg-[#304e42] text-[#f4f3ee]"
              : "bg-[#dad7ce] text-[#304e42]"
          }`}
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/15 text-xs font-bold">
            {calendlyUnlocked ? "✓" : "1"}
          </span>
          <div>
            <p className="text-xs font-semibold">Company & Contact Info</p>
            <p className="text-[11px] opacity-80">Name, Company, Phone & Web</p>
          </div>
        </div>

        <div
          className={`flex items-center gap-3 rounded-xl px-4 py-3 ${
            calendlyUnlocked
              ? "bg-[#304e42] text-[#f4f3ee]"
              : "bg-[#f4f3ee] text-[#355a42]"
          }`}
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-black/10 text-xs font-bold">
            2
          </span>
          <div>
            <p className="text-xs font-semibold">Calendly Time Selection</p>
            <p className="text-[11px] opacity-80">
              {calendlyUnlocked
                ? "Unlocked — pick your slot"
                : "Unlocks after Step 1"}
            </p>
          </div>
        </div>
      </div>

      {!calendlyUnlocked ? (
        <form
          onSubmit={handleUnlockCalendly}
          className="space-y-5 rounded-3xl border border-[#304e42]/15 bg-white p-6 shadow-sm sm:p-8"
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#52805a]">
              Step 1 of 2
            </span>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#304e42]">
              Tell Us About Your Organization
            </h2>
            <p className="mt-1 text-sm text-[#355a42]">
              Enter your contact information and website below to immediately
              open our Calendly consultation calendar.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#304e42]">
                Full Name *
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52805a]" />
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="Minji Park"
                  className="w-full rounded-xl border border-[#304e42]/18 bg-[#f4f3ee] py-2.5 pl-10 pr-4 text-sm text-[#304e42] placeholder:text-[#52805a]/70 focus:border-[#52805a] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#304e42]">
                Company / Brand Name *
              </label>
              <div className="relative">
                <Building2 className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52805a]" />
                <input
                  required
                  type="text"
                  value={form.company}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, company: e.target.value }))
                  }
                  placeholder="Verdant Apothecary Co."
                  className="w-full rounded-xl border border-[#304e42]/18 bg-[#f4f3ee] py-2.5 pl-10 pr-4 text-sm text-[#304e42] placeholder:text-[#52805a]/70 focus:border-[#52805a] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#304e42]">
                Phone Number / WhatsApp *
              </label>
              <div className="relative">
                <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52805a]" />
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  placeholder="+1 (555) 234-8910"
                  className="w-full rounded-xl border border-[#304e42]/18 bg-[#f4f3ee] py-2.5 pl-10 pr-4 text-sm text-[#304e42] placeholder:text-[#52805a]/70 focus:border-[#52805a] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#304e42]">
                Website URL *
              </label>
              <div className="relative">
                <Globe className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52805a]" />
                <input
                  required
                  type="text"
                  value={form.website}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, website: e.target.value }))
                  }
                  placeholder="https://yourcompany.com"
                  className="w-full rounded-xl border border-[#304e42]/18 bg-[#f4f3ee] py-2.5 pl-10 pr-4 text-sm text-[#304e42] placeholder:text-[#52805a]/70 focus:border-[#52805a] focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#304e42]">
                Work Email (optional)
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52805a]" />
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-[#304e42]/18 bg-[#f4f3ee] py-2.5 pl-10 pr-4 text-sm text-[#304e42] placeholder:text-[#52805a]/70 focus:border-[#52805a] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#304e42]">
                Discussion Focus
              </label>
              <select
                value={form.topic}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, topic: e.target.value }))
                }
                className="w-full rounded-xl border border-[#304e42]/18 bg-[#f4f3ee] px-4 py-2.5 text-sm text-[#304e42] focus:border-[#52805a] focus:outline-none"
              >
                {TOPICS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#304e42]">
              Estimated Volume or Project Notes (optional)
            </label>
            <textarea
              rows={2}
              value={form.notes}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, notes: e.target.value }))
              }
              placeholder="Interested in 9X & 12X sample kits or 25 kg drums..."
              className="w-full rounded-xl border border-[#304e42]/18 bg-[#f4f3ee] px-4 py-2.5 text-sm text-[#304e42] placeholder:text-[#52805a]/70 focus:border-[#52805a] focus:outline-none"
            />
          </div>

          {errorMsg && (
            <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#304e42] px-6 py-3.5 text-sm font-semibold text-[#f4f3ee] transition-all hover:bg-[#355a42] disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Preparing Calendly Scheduler...
              </>
            ) : (
              <>
                Continue to Book Meeting on Calendly
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </form>
      ) : (
        <div className="space-y-5 rounded-3xl border border-[#52805a]/35 bg-white p-6 shadow-sm sm:p-8">
          {/* Submitted Details Summary Banner */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#52805a]/25 bg-[#f4f3ee] p-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#52805a]" />
              <div className="space-y-1 text-xs">
                <p className="font-semibold text-[#304e42]">
                  Profile Verified ({referenceId}) — Calendly Scheduler Unlocked
                </p>
                <p className="text-[#355a42]">
                  <strong>{form.name}</strong> &bull; {form.company} &bull;{" "}
                  {form.phone} &bull;{" "}
                  <span className="underline">{normalizedWebsite}</span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setCalendlyUnlocked(false);
                setBookingConfirmed(false);
              }}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[#304e42]/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#304e42] transition-colors hover:border-[#52805a]"
            >
              <Edit3 className="h-3.5 w-3.5" />
              Edit Details
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-[#52805a]" />
              <h2 className="text-xl font-semibold text-[#304e42]">
                Select Your Meeting Slot via Calendly
              </h2>
            </div>

            {hasLiveCalendlyUrl && (
              <a
                href={prefilledCalendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#304e42]/20 px-3.5 py-1.5 text-xs font-semibold text-[#304e42] transition-colors hover:border-[#52805a] hover:bg-[#f4f3ee]"
              >
                Open Calendly in New Tab
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          {hasLiveCalendlyUrl ? (
            <div className="relative overflow-hidden rounded-2xl border border-[#304e42]/15 bg-[#f4f3ee]">
              {!calendlyLoaded && (
                <div className="flex h-[540px] flex-col items-center justify-center gap-3 p-6 text-center">
                  <Sparkles className="h-7 w-7 animate-pulse text-[#52805a]" />
                  <p className="text-sm font-semibold text-[#304e42]">
                    Loading Live Calendly Scheduler...
                  </p>
                  <p className="max-w-sm text-xs text-[#355a42]">
                    Your details for {form.company} are prefilled automatically.
                  </p>
                </div>
              )}

              <div
                ref={widgetContainerRef}
                className="calendly-inline-widget w-full"
                style={{ minWidth: "280px", height: "660px" }}
              />
            </div>
          ) : bookingConfirmed ? (
            <div className="rounded-2xl border border-[#52805a]/30 bg-[#dad7ce]/45 p-7 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#304e42] text-[#dad7ce]">
                <CalendarCheck2 className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-[#304e42]">
                Consultation Reserved for {selectedDayObj?.day},{" "}
                {selectedDayObj?.date} at {selectedTime}
              </h3>
              <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#355a42]">
                Booking reference <strong>{referenceId}</strong> for{" "}
                <strong>{form.company}</strong>. Our specialist will reach out to{" "}
                <strong>{form.phone}</strong> with your tasting & sourcing agenda.
              </p>
              <button
                type="button"
                onClick={() => setBookingConfirmed(false)}
                className="mt-5 cursor-pointer rounded-full border border-[#304e42]/20 bg-white px-5 py-2 text-xs font-semibold text-[#304e42] hover:border-[#52805a]"
              >
                Reschedule Time Slot
              </button>
            </div>
          ) : (
            <div className="space-y-6 rounded-2xl border border-[#304e42]/15 bg-[#f4f3ee] p-5 sm:p-6">
              <div className="flex flex-col justify-between gap-2 border-b border-[#304e42]/12 pb-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-sm font-semibold text-[#304e42]">
                    Bamu Trade & Sourcing Desk &bull; 20 Min Video Call
                  </p>
                  <p className="text-xs text-[#355a42]">
                    Topic: {form.topic}
                  </p>
                </div>
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#dad7ce] px-3 py-1 text-[11px] font-semibold text-[#304e42]">
                  <Clock className="h-3.5 w-3.5" />
                  20 min &bull; Pacific Time
                </span>
              </div>

              <div>
                <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#304e42]">
                  1. Pick a Date
                </p>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                  {upcomingDays.map((day) => {
                    const active = selectedDay === day.key;
                    return (
                      <button
                        key={day.key}
                        type="button"
                        onClick={() => setSelectedDay(day.key)}
                        className={`cursor-pointer rounded-xl border px-3 py-2.5 text-center transition-all ${
                          active
                            ? "border-[#304e42] bg-[#304e42] text-[#dad7ce] shadow-xs"
                            : "border-[#304e42]/18 bg-white text-[#304e42] hover:border-[#52805a]"
                        }`}
                      >
                        <span className="block text-[11px] opacity-80">
                          {day.day}
                        </span>
                        <span className="block text-sm font-semibold">
                          {day.date}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#304e42]">
                  2. Choose Available Time
                </p>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {TIME_SLOTS.map((slot) => {
                    const active = selectedTime === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTime(slot)}
                        className={`cursor-pointer rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all ${
                          active
                            ? "border-[#52805a] bg-[#a1b18c]/35 text-[#304e42]"
                            : "border-[#304e42]/18 bg-white text-[#304e42] hover:border-[#52805a]"
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col items-start justify-between gap-3 border-t border-[#304e42]/12 pt-4 sm:flex-row sm:items-center">
                <p className="text-[11px] text-[#52805a]">
                  Live Calendly widget activates automatically when{" "}
                  <code className="rounded bg-[#dad7ce] px-1 py-0.5 text-[10px]">
                    NEXT_PUBLIC_CALENDLY_URL
                  </code>{" "}
                  is configured.
                </p>
                <button
                  type="button"
                  onClick={() => setBookingConfirmed(true)}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-[#304e42] px-6 py-3 text-xs font-semibold text-[#f4f3ee] transition-colors hover:bg-[#355a42]"
                >
                  Confirm Meeting Slot
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
