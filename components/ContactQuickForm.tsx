"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, CheckCircle2, Send } from "lucide-react";

export default function ContactQuickForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("Product & Retail Question");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="rounded-3xl border border-[#4c881c]/30 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#e3efc9] text-[#284c0e]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="text-xl font-semibold text-[#14230d]">
          Message Received
        </h3>
        <p className="mt-2 text-sm text-[#4c5d41]">
          Thank you, <strong>{name}</strong>. Our concierge team will respond
          within one business day. Need an immediate slot? Book directly via
          Calendly on our Inquiry page.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/inquiry"
            className="inline-flex items-center gap-2 rounded-full bg-[#09160d] px-5 py-2.5 text-xs font-semibold text-[#e8cd8b] hover:bg-[#19361f]"
          >
            <Calendar className="h-3.5 w-3.5" />
            Book Calendly Meeting
          </Link>
          <button
            type="button"
            onClick={() => {
              setSent(false);
              setName("");
              setEmail("");
              setPhone("");
              setMessage("");
            }}
            className="cursor-pointer rounded-full border border-[#14230d]/20 px-5 py-2.5 text-xs font-semibold text-[#14230d]"
          >
            Send Another Note
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-3xl border border-[#14230d]/12 bg-white p-6 shadow-sm sm:p-8"
    >
      <div>
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3d6a22]">
          Direct Concierge
        </span>
        <h2 className="mt-1 text-2xl font-semibold text-[#14230d]">
          Send Us a Message
        </h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#14230d]">
            Your Name *
          </label>
          <input
            required
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jordan Lee"
            className="w-full rounded-xl border border-[#14230d]/15 bg-[#faf8ef] px-4 py-2.5 text-sm text-[#14230d] focus:border-[#4c881c] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#14230d]">
            Phone / WhatsApp
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 (555) 234-8910"
            className="w-full rounded-xl border border-[#14230d]/15 bg-[#faf8ef] px-4 py-2.5 text-sm text-[#14230d] focus:border-[#4c881c] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#14230d]">
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@domain.com"
            className="w-full rounded-xl border border-[#14230d]/15 bg-[#faf8ef] px-4 py-2.5 text-sm text-[#14230d] focus:border-[#4c881c] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#14230d]">
            Inquiry Type
          </label>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full rounded-xl border border-[#14230d]/15 bg-[#faf8ef] px-4 py-2.5 text-sm text-[#14230d] focus:border-[#4c881c] focus:outline-none"
          >
            <option>Product & Retail Question</option>
            <option>Order Support & Tracking</option>
            <option>Wholesale & Commercial Distribution</option>
            <option>Press & Culinary Collaborations</option>
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-[#14230d]">
          Message *
        </label>
        <textarea
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us how we can help with your bamboo salt order or partnership..."
          className="w-full rounded-xl border border-[#14230d]/15 bg-[#faf8ef] px-4 py-2.5 text-sm text-[#14230d] focus:border-[#4c881c] focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#09160d] px-6 py-3.5 text-sm font-semibold text-[#e8cd8b] transition-colors hover:bg-[#19351e]"
      >
        <Send className="h-4 w-4" />
        Send Message
      </button>
    </form>
  );
}
