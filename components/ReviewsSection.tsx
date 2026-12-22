"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Building2,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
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
import {
  BambooNodeDivider,
  BambooStalkDecor,
  SaltCrystalCluster,
} from "./BambooSaltMotifs";

const MAX_PHOTOS = 3;
const MAX_BYTES = 2 * 1024 * 1024;
const ACCEPTED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const COVERFLOW_OFFSETS = [-3, -2, -1, 0, 1, 2, 3] as const;

function getReviewBackdrop(item: CustomerReview): string {
  if (item.photos.length > 0) return item.photos[0];
  if (item.buyerType === "bulk") return "/images/craft-kiln.webp";
  if (item.productBought.includes("12X")) return "/images/product-12x.webp";
  if (item.productBought.includes("9X")) return "/images/product-9x.webp";
  if (item.productBought.includes("6X")) return "/images/product-6x.webp";
  return "/images/product-3x.webp";
}

interface PendingPhoto {
  file: File;
  previewUrl: string;
}

export default function ReviewsSection() {
  const [reviews, setReviews] = useState<CustomerReview[]>(SEEDED_REVIEWS);
  const [filter, setFilter] = useState<"all" | BuyerType>("all");
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [desktopCursor, setDesktopCursor] = useState(0);
  const [desktopPaused, setDesktopPaused] = useState(false);

  // Submission form state
  const [name, setName] = useState("");
  const [buyerType, setBuyerType] = useState<BuyerType>("retail");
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
  const mobileRailRef = useRef<HTMLDivElement>(null);
  const railPausedRef = useRef(false);
  const resumeTimerRef = useRef<number | null>(null);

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

  // Auto-gliding + natively swipeable horizontal loop for mobile/tablet (< lg)
  useEffect(() => {
    const rail = mobileRailRef.current;
    if (!rail) return;

    let rafId = 0;
    const stepGlide = () => {
      if (!railPausedRef.current && rail.offsetParent !== null) {
        rail.scrollLeft += 0.55;
        const half = rail.scrollWidth / 2;
        if (half > 0 && rail.scrollLeft >= half) {
          rail.scrollLeft -= half;
        }
      }
      rafId = requestAnimationFrame(stepGlide);
    };

    rafId = requestAnimationFrame(stepGlide);
    return () => {
      cancelAnimationFrame(rafId);
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    };
  }, [filteredReviews.length, filter]);

  // Auto-advance desktop Cover-Flow carousel cleanly every 3.8s unless paused/lightbox open
  useEffect(() => {
    if (desktopPaused || lightboxSrc || filteredReviews.length === 0) return;
    const timer = window.setInterval(() => {
      setDesktopCursor((prev) => prev + 1);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [desktopPaused, lightboxSrc, filteredReviews.length]);

  const pauseMobileGlide = () => {
    railPausedRef.current = true;
    if (resumeTimerRef.current) {
      window.clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
  };

  const scheduleResumeMobileGlide = () => {
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(() => {
      railPausedRef.current = false;
    }, 2200);
  };

  const nudgeMobileRail = (dir: -1 | 1) => {
    const rail = mobileRailRef.current;
    if (!rail) return;
    pauseMobileGlide();
    rail.scrollBy({ left: dir * 290, behavior: "smooth" });
    scheduleResumeMobileGlide();
  };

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
      className="relative overflow-hidden border-t border-white/10 bg-gradient-to-b from-[#082412] via-[#0b2e17] to-[#082412] py-20 text-[#fcfbf5] sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-96 w-[520px] max-w-[90vw] rounded-full bg-[#ffd966]/10 blur-3xl"
      />
      <BambooStalkDecor
        tone="dark"
        side="left"
        className="absolute -bottom-8 -left-10 h-72 w-48 opacity-20"
      />
      <SaltCrystalCluster
        tone="dark"
        className="absolute right-8 top-16 hidden h-20 w-20 opacity-40 md:block"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8">
        <BambooNodeDivider tone="dark" className="mb-12" />

        {/* Centered Editorial Header + Rating & Filter Controls (Desktop mirrors reference video header) */}
        <div className="mb-10 flex flex-col items-center justify-between gap-6 text-center">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#8df542]">
              <span>04</span>
              <span className="h-1 w-1 rounded-full bg-[#8df542]" />
              <span>Trusted Voices</span>
            </div>
            <h2
              id="reviews-heading"
              className="text-3xl font-semibold tracking-tight text-white sm:text-5xl"
            >
              Crafted for Every Daily Ritual &amp; Kitchen
            </h2>
            <p className="text-sm leading-relaxed text-[#e4f3dc]/90 sm:text-base">
              Verified feedback from mineral ritualists, fine kitchens, and global bulk kiln partners.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className="apple-liquid-glass inline-flex items-center gap-2.5 rounded-full border-[#ffd966]/45 px-4 py-2 text-xs font-semibold text-[#fcfbf5]">
              <Star className="h-4 w-4 fill-[#ffd966] text-[#ffd966]" />
              <span className="tabular-nums">{averageRating} / 5.0</span>
              <span className="text-[#bce8a8]">({reviews.length} Reviews)</span>
            </div>

            <div className="apple-liquid-glass inline-flex rounded-full p-1">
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
                    onClick={() => {
                      setFilter(tab.id);
                      setDesktopCursor(0);
                    }}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? "bg-[#8df542] text-[#082412]"
                        : "text-[#e4f3dc] hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Full-Bleed 5-Card Cover-Flow Showcase Matching Reference Video (lg+) */}
      <div
        className="relative z-10 hidden w-full lg:block"
        onMouseEnter={() => setDesktopPaused(true)}
        onMouseLeave={() => setDesktopPaused(false)}
      >
        <div
          className="relative mx-auto h-[490px] w-full overflow-hidden [--cf-step:314px] xl:h-[510px] xl:[--cf-step:346px]"
          aria-roledescription="carousel"
          aria-label="Customer reviews cover-flow showcase"
        >
          {/* Soft side vignettes echoing edge cards fading smoothly outward */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-40 w-24 bg-gradient-to-r from-[#082412] to-transparent xl:w-36"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-40 w-24 bg-gradient-to-l from-[#082412] to-transparent xl:w-36"
          />

          {COVERFLOW_OFFSETS.map((offset) => {
            const k = desktopCursor + offset;
            const len = filteredReviews.length || 1;
            const itemIdx = ((k % len) + len) % len;
            const item = filteredReviews[itemIdx];
            if (!item) return null;

            const isCenter = offset === 0;
            const absOff = Math.abs(offset);
            const scale =
              isCenter ? 1 : absOff === 1 ? 0.88 : absOff === 2 ? 0.79 : 0.7;
            const opacity =
              isCenter ? 1 : absOff === 1 ? 0.92 : absOff === 2 ? 0.68 : 0;
            const zIndex = 30 - absOff * 10;
            const isBulk = item.buyerType === "bulk";
            const backdropSrc = getReviewBackdrop(item);

            return (
              <article
                key={k}
                onClick={() => {
                  if (!isCenter) setDesktopCursor(k);
                }}
                aria-hidden={absOff >= 3}
                style={{
                  transform: `translate3d(calc(-50% + var(--cf-step) * ${offset}), -50%, 0) scale(${scale})`,
                  opacity,
                  zIndex,
                  transition:
                    "transform 560ms cubic-bezier(0.22, 1, 0.36, 1), opacity 520ms ease",
                }}
                className={`absolute left-1/2 top-1/2 flex h-[454px] w-[308px] flex-col justify-end overflow-hidden rounded-[26px] border bg-[#06180c] shadow-[0_26px_70px_rgba(0,0,0,0.5)] xl:h-[476px] xl:w-[336px] ${
                  isCenter
                    ? "cursor-default border-white/40 ring-1 ring-[#8df542]/45"
                    : "cursor-pointer border-white/15"
                }`}
              >
                {/* Full-Bleed Portrait Craft / Product Photograph */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={backdropSrc}
                  alt={item.productBought}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                />

                {/* Top gradient for visual depth */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-[#04140a]/65"
                />

                {/* Floating Inset Narrative Card inside bottom half (exact reference video signature) */}
                <div
                  className={`relative z-10 mx-3.5 mb-3.5 flex flex-col justify-between rounded-[20px] border p-5 backdrop-blur-md transition-colors duration-500 ${
                    isCenter
                      ? "border-white bg-[#fcfbf5]/95 text-[#082412] shadow-[0_14px_34px_rgba(4,20,10,0.3)]"
                      : "border-white/55 bg-[#eef4ea]/85 text-[#142d1a]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                          isBulk
                            ? "bg-[#fff1c2] text-[#7a4b00]"
                            : "bg-[#e3f8d3] text-[#155a27]"
                        }`}
                      >
                        {isBulk ? (
                          <Building2 className="h-3 w-3" />
                        ) : (
                          <ShoppingBag className="h-3 w-3" />
                        )}
                        {isBulk ? "Bulk Partner" : "Verified Buyer"}
                      </span>

                      <div
                        className="flex items-center gap-0.5"
                        aria-label={`${item.rating} out of 5 stars`}
                      >
                        {Array.from({ length: 5 }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className={`h-3 w-3 ${
                              starIdx < item.rating
                                ? isBulk
                                  ? "fill-[#d68c00] text-[#d68c00]"
                                  : "fill-[#1b7a34] text-[#1b7a34]"
                                : "text-[#082412]/20"
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <h3 className="mt-2.5 text-lg font-bold tracking-tight text-[#082412]">
                      {item.name}
                    </h3>

                    <p
                      className={`text-[11px] font-semibold ${
                        isBulk ? "text-[#945c00]" : "text-[#1b7a34]"
                      }`}
                    >
                      {item.productBought}
                    </p>

                    <p className="mt-2 line-clamp-4 text-[13px] leading-relaxed text-[#214229]">
                      &ldquo;{item.review}&rdquo;
                    </p>
                  </div>

                  <div className="mt-3.5 flex items-center justify-between border-t border-[#082412]/10 pt-2.5 text-[11px] text-[#45634b]">
                    <span className="truncate font-medium">
                      {item.locationOrRole || "Verified Customer"}
                    </span>
                    <div className="flex shrink-0 items-center gap-2">
                      {item.photos.length > 0 && isCenter && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setLightboxSrc(item.photos[0]);
                          }}
                          aria-label={`Inspect photo from ${item.name}`}
                          className="cursor-pointer rounded-full bg-[#082412]/10 px-2 py-0.5 text-[10px] font-semibold text-[#082412] transition-colors hover:bg-[#082412] hover:text-white"
                        >
                          Photo
                        </button>
                      )}
                      <span className="tabular-nums">{item.createdAt}</span>
                    </div>
                  </div>
                </div>

                {/* Frosted Mist Veil dimming side & outer cards while centered card stays crisp */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 z-20 rounded-[26px] transition-opacity duration-500 ${
                    isCenter
                      ? "bg-transparent opacity-0"
                      : absOff === 1
                        ? "bg-[#0a2916]/42 opacity-100 backdrop-blur-[1px]"
                        : "bg-[#082412]/62 opacity-100 backdrop-blur-[2px]"
                  }`}
                />
              </article>
            );
          })}
        </div>

        {/* Circular Prev / Next Arrow Buttons centered cleanly right below the active card */}
        <div className="mt-4 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setDesktopCursor((prev) => prev - 1)}
            aria-label="Previous review card"
            className="apple-liquid-glass flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-white transition-all hover:scale-105 hover:bg-white/25"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setDesktopCursor((prev) => prev + 1)}
            aria-label="Next review card"
            className="apple-liquid-glass flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-white transition-all hover:scale-105 hover:bg-white/25"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Lower Band: Mobile Swipeable Carousel + Centered Verified Review Desk */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8">
        <div className="grid min-w-0 gap-8 lg:mt-14">
          {/* Mobile & Tablet (< lg): Compact Auto-Gliding + Touch-Swipeable Review Carousel */}
          <div className="min-w-0 w-full overflow-hidden lg:hidden">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#b4d6b0]">
                Swipe to explore reviews
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => nudgeMobileRail(-1)}
                  aria-label="Scroll reviews left"
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/8 text-white/80 transition-colors hover:bg-white/20"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => nudgeMobileRail(1)}
                  aria-label="Scroll reviews right"
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/8 text-white/80 transition-colors hover:bg-white/20"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div
              ref={mobileRailRef}
              onTouchStart={pauseMobileGlide}
              onTouchEnd={scheduleResumeMobileGlide}
              onPointerDown={pauseMobileGlide}
              onPointerUp={scheduleResumeMobileGlide}
              onMouseEnter={pauseMobileGlide}
              onMouseLeave={scheduleResumeMobileGlide}
              className="no-scrollbar flex cursor-grab gap-4 overflow-x-auto pb-2 active:cursor-grabbing"
              style={{ WebkitOverflowScrolling: "touch" }}
            >
              {[...filteredReviews, ...filteredReviews].map((item, dupIdx) => {
                const isBulk = item.buyerType === "bulk";
                const isDuplicate = dupIdx >= filteredReviews.length;
                return (
                  <article
                    key={`mobile-${dupIdx}-${item.id}`}
                    aria-hidden={isDuplicate}
                    className={`flex w-[80vw] max-w-[318px] shrink-0 flex-col justify-between rounded-3xl p-5 shadow-md ${
                      isBulk
                        ? "apple-liquid-glass border-[#ffd966]/45 bg-[#123c20]/75 text-[#fcfbf5]"
                        : "apple-liquid-glass text-[#fcfbf5]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: 5 }).map((_, starIdx) => (
                            <Star
                              key={starIdx}
                              className={`h-3.5 w-3.5 ${
                                starIdx < item.rating
                                  ? isBulk
                                    ? "fill-[#ffd966] text-[#ffd966]"
                                    : "fill-[#8df542] text-[#8df542]"
                                  : "text-white/25"
                              }`}
                            />
                          ))}
                        </div>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                            isBulk
                              ? "border border-[#ffd966]/40 bg-[#1a4a2a] text-[#ffd966]"
                              : "border border-[#8df542]/30 bg-[#10381e]/80 text-[#8df542]"
                          }`}
                        >
                          {isBulk ? "Bulk Partner" : "Verified"}
                        </span>
                      </div>

                      <p
                        className={`mt-2.5 text-[11px] font-semibold ${
                          isBulk ? "text-[#ffd966]" : "text-[#9cf542]"
                        }`}
                      >
                        {item.productBought}
                      </p>

                      <p className="mt-2 line-clamp-4 text-[13px] leading-relaxed text-[#ecf7dc]">
                        &ldquo;{item.review}&rdquo;
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-white/12 pt-3 text-xs text-[#bce0b8]">
                      <p className="font-semibold text-white">{item.name}</p>
                      <span className="text-[11px] tabular-nums text-[#a5c8a2]">
                        {item.createdAt}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Centered Professional Verified Review Desk Submission Card */}
          <aside className="relative mx-auto w-full max-w-2xl min-w-0 overflow-hidden rounded-[30px] border border-white/18 bg-gradient-to-b from-[#113a20]/90 via-[#082513]/95 to-[#06180c] p-6 shadow-[0_28px_72px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#8df542]/45 to-transparent"
            />

            <div className="mb-6 border-b border-white/12 pb-5">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8df542]/30 bg-[#10381e] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#8df542]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Verified Review Desk
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#b4d6b0]">
                  <Lock aria-hidden="true" className="h-3.5 w-3.5 text-[#ffd966]" />
                  Encrypted &amp; Sanitized
                </span>
              </div>
              <h3 className="mt-3 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                Submit a Product Review
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#b4d6b0]">
                All feedback undergoes automatic content &amp; photo integrity verification.
              </p>
            </div>

            {submittedNotice && (
              <div
                role="status"
                className="mb-5 flex items-center gap-2.5 rounded-2xl border border-[#8df542]/40 bg-[#10381e]/90 px-4 py-3 text-xs font-medium text-[#e4f8d4]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#8df542]" />
                <span>
                  Thank you! Your review passed validation and is now displayed.
                </span>
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="mb-5 rounded-2xl border border-red-400/35 bg-red-950/60 px-4 py-3 text-xs font-medium text-red-200"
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

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="review-name"
                    className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#b4d6b0]"
                  >
                    Full Name *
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
                    className="w-full rounded-xl border border-white/15 bg-[#05170b]/80 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 transition-colors focus:border-[#8df542] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="review-buyer-type"
                    className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#b4d6b0]"
                  >
                    Customer Type
                  </label>
                  <select
                    id="review-buyer-type"
                    value={buyerType}
                    onChange={(e) =>
                      setBuyerType(e.target.value === "bulk" ? "bulk" : "retail")
                    }
                    className="w-full rounded-xl border border-white/15 bg-[#05170b]/95 px-3 py-2.5 text-sm text-white transition-colors focus:border-[#8df542] focus:outline-none"
                  >
                    <option value="retail">Retail E-Commerce</option>
                    <option value="bulk">Bulk / Wholesale</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="review-product"
                    className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#b4d6b0]"
                  >
                    Product Purchased *
                  </label>
                  <select
                    id="review-product"
                    value={productBought}
                    onChange={(e) => setProductBought(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#05170b]/95 px-3 py-2.5 text-xs font-medium text-white transition-colors focus:border-[#8df542] focus:outline-none sm:text-sm"
                  >
                    {ALLOWED_REVIEW_PRODUCTS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#b4d6b0]">
                    Rating &bull; {rating}.0 / 5
                  </span>
                  <div className="flex h-[42px] items-center justify-between rounded-xl border border-white/15 bg-[#05170b]/80 px-3">
                    {([1, 2, 3, 4, 5] as const).map((starVal) => (
                      <button
                        key={starVal}
                        type="button"
                        onClick={() => setRating(starVal)}
                        aria-label={`Rate ${starVal} stars`}
                        className="cursor-pointer p-0.5 transition-transform hover:scale-115"
                      >
                        <Star
                          className={`h-4 w-4 ${
                            starVal <= rating
                              ? "fill-[#ffd966] text-[#ffd966]"
                              : "text-white/25"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between text-[11px]">
                  <label
                    htmlFor="review-body"
                    className="font-semibold uppercase tracking-wider text-[#b4d6b0]"
                  >
                    Experience &amp; Notes *
                  </label>
                  <span className="text-[#a5c8a2] tabular-nums">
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
                  placeholder="Comment on mineral flavor, alkalinity, packaging, or wholesale fulfillment..."
                  className="w-full rounded-xl border border-white/15 bg-[#05170b]/80 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 transition-colors focus:border-[#8df542] focus:outline-none"
                />
              </div>

              {/* Safe Optional Photos Picker */}
              <div>
                <label
                  htmlFor="review-photos"
                  className="mb-1.5 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#b4d6b0]"
                >
                  <span>Attachments (Optional)</span>
                  <span className="text-[10px] font-normal normal-case tracking-normal text-[#a5c8a2]">
                    Max 3 &bull; JPEG / PNG / WebP &le; 2 MB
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
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[#8df542]/35 bg-[#05170b]/70 px-4 py-2.5 text-xs font-semibold text-[#e4f3dc] transition-colors hover:border-[#8df542] hover:bg-[#0d331b] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Camera className="h-3.5 w-3.5 text-[#8df542]" />
                    Attach Photos
                  </button>

                  {pendingPhotos.map((p, idx) => (
                    <div
                      key={p.previewUrl}
                      className="relative h-11 w-11 overflow-hidden rounded-xl border border-white/25"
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
                        className="absolute right-0.5 top-0.5 cursor-pointer rounded-full bg-black/75 p-0.5 text-white hover:bg-red-600"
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
                className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#8df542] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#082412] shadow-lg transition-all hover:bg-[#b5ff73] disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Verifying Submission...
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" />
                    Submit Verified Review
                  </>
                )}
              </button>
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
