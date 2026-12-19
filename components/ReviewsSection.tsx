"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Building2,
  Camera,
  CheckCircle2,
  Loader2,
  Lock,
  Send,
  ShieldCheck,
  ShoppingBag,
  Star,
  Trash2,
  X,
} from "lucide-react";
import {
  ALLOWED_REVIEW_PRODUCTS,
  type BuyerType,
  type CustomerReview,
  SEEDED_REVIEWS,
} from "@/lib/reviews";
import { BambooNodeDivider } from "./BambooSaltMotifs";

const MAX_PHOTOS = 3;
const MAX_BYTES = 2 * 1024 * 1024;
const ACCEPTED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

interface PendingPhoto {
  file: File;
  previewUrl: string;
}

export default function ReviewsSection() {
  const [reviews, setReviews] = useState<CustomerReview[]>(SEEDED_REVIEWS);
  const [filter, setFilter] = useState<"all" | BuyerType>("all");
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  // Submission form state
  const [name, setName] = useState("");
  const [buyerType, setBuyerType] = useState<BuyerType>("retail");
  const [locationOrRole, setLocationOrRole] = useState("");
  const [productBought, setProductBought] = useState<string>(
    ALLOWED_REVIEW_PRODUCTS[0]
  );
  const [rating, setRating] = useState<1 | 2 | 3 | 4 | 5>(5);
  const [reviewText, setReviewText] = useState("");
  const [faxTrap, setFaxTrap] = useState("");
  const [pendingPhotos, setPendingPhotos] = useState<PendingPhoto[]>([]);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const previewUrlsRef = useRef<string[]>([]);

  useEffect(() => {
    const urls = previewUrlsRef.current;
    return () => {
      for (const u of urls) URL.revokeObjectURL(u);
    };
  }, []);

  const filteredReviews = useMemo(() => {
    if (filter === "all") return reviews;
    return reviews.filter((r) => r.buyerType === filter);
  }, [filter, reviews]);

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return "5.0";
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / reviews.length).toFixed(1);
  }, [reviews]);

  const handlePhotoPick = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMsg(null);
    const chosen = Array.from(e.target.files ?? []);
    if (chosen.length === 0) return;

    const remainingSlots = MAX_PHOTOS - pendingPhotos.length;
    if (chosen.length > remainingSlots) {
      setErrorMsg(`You can attach up to ${MAX_PHOTOS} photos total.`);
      return;
    }

    const nextItems: PendingPhoto[] = [];
    for (const file of chosen) {
      if (!ACCEPTED_TYPES.has(file.type)) {
        setErrorMsg("Only JPEG, PNG, or WebP images are permitted.");
        return;
      }
      if (file.size > MAX_BYTES) {
        setErrorMsg("Each photo must be 2 MB or smaller.");
        return;
      }
      const previewUrl = URL.createObjectURL(file);
      previewUrlsRef.current.push(previewUrl);
      nextItems.push({ file, previewUrl });
    }

    setPendingPhotos((prev) => [...prev, ...nextItems]);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const removePendingPhoto = (index: number) => {
    setPendingPhotos((prev) => {
      const target = prev[index];
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((_, idx) => idx !== index);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmittedNotice(false);
    setSubmitting(true);

    try {
      const payload = new FormData();
      payload.set("name", name.trim());
      payload.set("buyerType", buyerType);
      payload.set("locationOrRole", locationOrRole.trim());
      payload.set("productBought", productBought);
      payload.set("rating", String(rating));
      payload.set("review", reviewText.trim());
      payload.set("faxTrap", faxTrap);

      for (const item of pendingPhotos) {
        payload.append("photos", item.file);
      }

      const res = await fetch("/api/reviews", {
        method: "POST",
        body: payload,
      });

      const data = (await res.json()) as {
        ok?: boolean;
        review?: CustomerReview;
        error?: string;
      };

      if (!res.ok || !data.ok || !data.review) {
        setErrorMsg(
          data.error ?? "Unable to verify and post your review. Please check your entries."
        );
        return;
      }

      const posted = data.review;
      setReviews((prev) => [posted, ...prev]);

      // Reset form & revoke temporary previews cleanly
      for (const item of pendingPhotos) URL.revokeObjectURL(item.previewUrl);
      setPendingPhotos([]);
      setName("");
      setLocationOrRole("");
      setReviewText("");
      setRating(5);
      setSubmittedNotice(true);
    } catch {
      setErrorMsg("Network error while submitting your review.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="relative overflow-hidden border-t border-[#10381e]/10 bg-[#f3f6e4] py-20 text-[#0a2e16] sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8">
        <BambooNodeDivider className="mb-12" />

        {/* Header + Aggregate Rating + Filter Pills */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#1b7a34]">
              <span>04</span>
              <span className="h-1 w-1 rounded-full bg-[#1b7a34]" />
              <span>Trusted Voices</span>
            </div>
            <h2
              id="reviews-heading"
              className="text-3xl font-semibold tracking-tight text-[#0a2e16] sm:text-5xl"
            >
              Retail &amp; Wholesale Buyer Reviews
            </h2>
            <p className="text-sm leading-relaxed text-[#2f523a] sm:text-base">
              Verified feedback from daily mineral ritualists, Michelin
              kitchens, apothecaries, and global bulk kiln partners.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#ffd966]/45 bg-[#0b2b16] px-4 py-2 text-xs font-semibold text-[#fcfbf5]">
              <Star className="h-4 w-4 fill-[#ffd966] text-[#ffd966]" />
              <span className="tabular-nums">{averageRating} / 5.0</span>
              <span className="text-[#bce8a8]">({reviews.length} Reviews)</span>
            </div>

            <div className="inline-flex rounded-full border border-[#10381e]/15 bg-white p-1">
              {(
                [
                  { id: "all", label: "All" },
                  { id: "retail", label: "Retail" },
                  { id: "bulk", label: "Bulk Buyers" },
                ] as const
              ).map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? "bg-[#0b2b16] text-[#8df542]"
                        : "text-[#2f523a] hover:text-[#0a2e16]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main 12-Col Layout: Reviews Grid (7) + Secure Review Submission Card (5) */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Reviews Feed */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {filteredReviews.map((item) => {
              const isBulk = item.buyerType === "bulk";
              return (
                <article
                  key={item.id}
                  className={`flex flex-col justify-between rounded-3xl border p-6 shadow-xs transition-shadow hover:shadow-md ${
                    isBulk
                      ? "border-[#ffd966]/40 bg-[#0b2b16] text-[#fcfbf5]"
                      : "border-[#10381e]/10 bg-white text-[#0a2e16]"
                  }`}
                >
                  <div>
                    {/* Top Row: Stars + Buyer Type Pill */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div
                        className="flex items-center gap-0.5"
                        aria-label={`${item.rating} out of 5 stars`}
                      >
                        {Array.from({ length: 5 }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className={`h-3.5 w-3.5 ${
                              starIdx < item.rating
                                ? isBulk
                                  ? "fill-[#ffd966] text-[#ffd966]"
                                  : "fill-[#1b7a34] text-[#1b7a34]"
                                : "text-current opacity-20"
                            }`}
                          />
                        ))}
                      </div>

                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                          isBulk
                            ? "border border-[#ffd966]/35 bg-[#123d21] text-[#ffd966]"
                            : "bg-[#eaf8de] text-[#1b7a34]"
                        }`}
                      >
                        {isBulk ? (
                          <Building2 className="h-3 w-3" />
                        ) : (
                          <ShoppingBag className="h-3 w-3" />
                        )}
                        {isBulk ? "Bulk Partner" : "Verified Buyer"}
                      </span>
                    </div>

                    {/* Product Bought Tag */}
                    <p
                      className={`mt-3 text-[11px] font-semibold ${
                        isBulk ? "text-[#cbe970]" : "text-[#4c6930]"
                      }`}
                    >
                      {item.productBought}
                    </p>

                    {/* Plain-text auto-escaped Review Quote */}
                    <p
                      className={`mt-2.5 text-sm leading-relaxed ${
                        isBulk ? "text-[#e4ead6]" : "text-[#394b31]"
                      }`}
                    >
                      &ldquo;{item.review}&rdquo;
                    </p>

                    {/* Optional Safe Photos */}
                    {item.photos.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {item.photos.map((src, idx) => (
                          <button
                            key={`${item.id}-photo-${idx}`}
                            type="button"
                            onClick={() => setLightboxSrc(src)}
                            aria-label={`View photo ${idx + 1} from ${item.name}`}
                            className="relative h-14 w-14 cursor-pointer overflow-hidden rounded-xl border border-white/15 bg-black/20 transition-transform hover:scale-105"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={src}
                              alt={`Customer upload by ${item.name}`}
                              className="h-full w-full object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Author Footer */}
                  <div
                    className={`mt-5 flex items-center justify-between border-t pt-3.5 text-xs ${
                      isBulk
                        ? "border-[#d8b36a]/20 text-[#b9c6a3]"
                        : "border-[#14230d]/10 text-[#566b46]"
                    }`}
                  >
                    <div>
                      <p
                        className={`font-semibold ${
                          isBulk ? "text-[#f7f3da]" : "text-[#14230d]"
                        }`}
                      >
                        {item.name}
                      </p>
                      <p className="text-[11px]">{item.locationOrRole}</p>
                    </div>
                    <span className="text-[11px] tabular-nums">
                      {item.createdAt}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right: Compact Security-Hardened Review Submission Form */}
          <aside className="rounded-3xl border border-[#14230d]/15 bg-white p-6 shadow-sm sm:p-7 lg:col-span-5">
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3d6a22]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Verified Review Desk
                </span>
                <h3 className="mt-1 text-xl font-semibold text-[#14230d]">
                  Share Your Bamu Experience
                </h3>
              </div>
              <Lock
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-[#4c881c]"
              />
            </div>

            {submittedNotice && (
              <div
                role="status"
                className="mb-4 flex items-center gap-2.5 rounded-2xl border border-[#4c881c]/30 bg-[#eef5df] px-4 py-3 text-xs font-medium text-[#21420c]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#3c6e18]" />
                <span>
                  Thank you! Your review passed validation and is now displayed.
                </span>
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="mb-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
              >
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Hidden Bot Honeypot */}
              <div aria-hidden="true" className="sr-only">
                <label htmlFor="review-fax-trap">Leave blank</label>
                <input
                  id="review-fax-trap"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={faxTrap}
                  onChange={(e) => setFaxTrap(e.target.value)}
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="review-name"
                    className="mb-1 block text-xs font-semibold text-[#14230d]"
                  >
                    Your Name *
                  </label>
                  <input
                    id="review-name"
                    required
                    minLength={2}
                    maxLength={60}
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Aria Chen"
                    className="w-full rounded-xl border border-[#14230d]/15 bg-[#faf8ef] px-3.5 py-2 text-sm text-[#14230d] focus:border-[#4c881c] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="review-buyer-type"
                    className="mb-1 block text-xs font-semibold text-[#14230d]"
                  >
                    Order Type
                  </label>
                  <select
                    id="review-buyer-type"
                    value={buyerType}
                    onChange={(e) =>
                      setBuyerType(e.target.value === "bulk" ? "bulk" : "retail")
                    }
                    className="w-full rounded-xl border border-[#14230d]/15 bg-[#faf8ef] px-3 py-2 text-sm text-[#14230d] focus:border-[#4c881c] focus:outline-none"
                  >
                    <option value="retail">Retail E-Commerce</option>
                    <option value="bulk">Bulk / Wholesale</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="review-product"
                    className="mb-1 block text-xs font-semibold text-[#14230d]"
                  >
                    Product Bought *
                  </label>
                  <select
                    id="review-product"
                    value={productBought}
                    onChange={(e) => setProductBought(e.target.value)}
                    className="w-full rounded-xl border border-[#14230d]/15 bg-[#faf8ef] px-3 py-2 text-xs font-medium text-[#14230d] focus:border-[#4c881c] focus:outline-none sm:text-sm"
                  >
                    {ALLOWED_REVIEW_PRODUCTS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="mb-1 block text-xs font-semibold text-[#14230d]">
                    Rating
                  </span>
                  <div className="flex items-center gap-1 rounded-xl border border-[#14230d]/15 bg-[#faf8ef] px-3 py-1.5">
                    {([1, 2, 3, 4, 5] as const).map((starVal) => (
                      <button
                        key={starVal}
                        type="button"
                        onClick={() => setRating(starVal)}
                        aria-label={`Rate ${starVal} stars`}
                        className="cursor-pointer p-0.5 transition-transform hover:scale-110"
                      >
                        <Star
                          className={`h-4 w-4 ${
                            starVal <= rating
                              ? "fill-[#4c881c] text-[#4c881c]"
                              : "text-[#9ba889]"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="review-role"
                  className="mb-1 block text-xs font-semibold text-[#14230d]"
                >
                  City or Company Name (optional)
                </label>
                <input
                  id="review-role"
                  maxLength={70}
                  type="text"
                  value={locationOrRole}
                  onChange={(e) => setLocationOrRole(e.target.value)}
                  placeholder="Portland, OR or Harbor Kitchen"
                  className="w-full rounded-xl border border-[#14230d]/15 bg-[#faf8ef] px-3.5 py-2 text-sm text-[#14230d] focus:border-[#4c881c] focus:outline-none"
                />
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <label
                    htmlFor="review-body"
                    className="font-semibold text-[#14230d]"
                  >
                    Your Review *
                  </label>
                  <span className="text-[11px] text-[#566b46] tabular-nums">
                    {reviewText.length}/800
                  </span>
                </div>
                <textarea
                  id="review-body"
                  required
                  minLength={15}
                  maxLength={800}
                  rows={3}
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Share flavor, alkalinity, solubility, or bulk delivery experience..."
                  className="w-full rounded-xl border border-[#14230d]/15 bg-[#faf8ef] px-3.5 py-2 text-sm text-[#14230d] focus:border-[#4c881c] focus:outline-none"
                />
              </div>

              {/* Safe Optional Photos Picker */}
              <div>
                <label
                  htmlFor="review-photos"
                  className="mb-1.5 flex items-center justify-between text-xs font-semibold text-[#14230d]"
                >
                  <span>Photos (optional — max 3)</span>
                  <span className="text-[10px] font-normal text-[#566b46]">
                    JPEG / PNG / WebP &le; 2 MB
                  </span>
                </label>

                <input
                  ref={fileInputRef}
                  id="review-photos"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  onChange={handlePhotoPick}
                  className="hidden"
                />

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={pendingPhotos.length >= MAX_PHOTOS}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-dashed border-[#14230d]/25 bg-[#faf8ef] px-3.5 py-2 text-xs font-semibold text-[#14230d] transition-colors hover:border-[#4c881c] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Camera className="h-3.5 w-3.5 text-[#4c881c]" />
                    Attach Photo
                  </button>

                  {pendingPhotos.map((p, idx) => (
                    <div
                      key={p.previewUrl}
                      className="relative h-12 w-12 overflow-hidden rounded-xl border border-[#14230d]/15"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.previewUrl}
                        alt={`Pending review upload ${idx + 1}`}
                        className="h-full w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removePendingPhoto(idx)}
                        aria-label={`Remove photo ${idx + 1}`}
                        className="absolute right-0.5 top-0.5 cursor-pointer rounded-full bg-black/70 p-0.5 text-white hover:bg-red-600"
                      >
                        <Trash2 className="h-2.5 w-2.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0b2b16] px-5 py-3 text-sm font-semibold text-[#8df542] transition-colors hover:bg-[#1b7a34] hover:text-white disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Verifying &amp; Submitting...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Submit Verified Review
                  </>
                )}
              </button>

              <p className="text-[11px] leading-relaxed text-[#566b46]">
                Protected by magic-byte image verification, rate limiting, and
                strict plain-text sanitization.
              </p>
            </form>
          </aside>
        </div>
      </div>

      {/* Safe Image Lightbox */}
      {lightboxSrc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Review photo preview"
          onClick={() => setLightboxSrc(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6 backdrop-blur-xs"
        >
          <button
            type="button"
            onClick={() => setLightboxSrc(null)}
            aria-label="Close photo preview"
            className="absolute right-6 top-6 cursor-pointer rounded-full bg-white/15 p-2 text-white hover:bg-white/25"
          >
            <X className="h-5 w-5" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={lightboxSrc}
            alt="Full customer review upload"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[82vh] max-w-full rounded-2xl object-contain shadow-2xl"
          />
        </div>
      )}
    </section>
  );
}
