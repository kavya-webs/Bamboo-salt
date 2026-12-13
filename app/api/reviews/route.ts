import { ALLOWED_REVIEW_PRODUCTS, type BuyerType } from "@/lib/reviews";

const MAX_PHOTOS = 3;
const MAX_PHOTO_BYTES = 2 * 1024 * 1024; // 2 MB per image
const RATE_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_MAX_SUBMISSIONS = 5;

const ALLOWED_PRODUCTS_SET = new Set<string>(ALLOWED_REVIEW_PRODUCTS);
const submissionTimestampsByIp = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "local";
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const recent = (submissionTimestampsByIp.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_WINDOW_MS
  );
  if (recent.length >= RATE_MAX_SUBMISSIONS) {
    submissionTimestampsByIp.set(ip, recent);
    return false;
  }
  recent.push(now);
  submissionTimestampsByIp.set(ip, recent);

  // Opportunistic cleanup so map cannot grow indefinitely
  if (submissionTimestampsByIp.size > 500) {
    for (const [key, stamps] of submissionTimestampsByIp.entries()) {
      if (stamps.every((ts) => now - ts >= RATE_WINDOW_MS)) {
        submissionTimestampsByIp.delete(key);
      }
    }
  }
  return true;
}

/**
 * Strips control chars and HTML delimiters so untrusted input remains pure text.
 */
function sanitizePlainText(raw: string, maxLength: number): string {
  return raw
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

/**
 * Verifies real image format strictly via binary magic bytes (rejects SVG, scripts, spoofed files).
 */
function detectSafeImageMime(bytes: Uint8Array): "image/jpeg" | "image/png" | "image/webp" | null {
  if (bytes.length < 12) return null;

  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return "image/jpeg";
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return "image/png";
  }

  // WebP: RIFF....WEBP
  if (
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return "image/webp";
  }

  return null;
}

const SECURITY_HEADERS = {
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
};

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    if (!checkRateLimit(ip)) {
      return Response.json(
        {
          ok: false,
          error:
            "Too many review submissions from this connection. Please wait a few minutes and try again.",
        },
        {
          status: 429,
          headers: { ...SECURITY_HEADERS, "Retry-After": "900" },
        }
      );
    }

    const contentType = request.headers.get("content-type") ?? "";
    if (!contentType.toLowerCase().includes("multipart/form-data")) {
      return Response.json(
        { ok: false, error: "Unsupported submission format." },
        { status: 415, headers: SECURITY_HEADERS }
      );
    }

    const formData = await request.formData();

    // Bot honeypot check
    const faxTrap = String(formData.get("faxTrap") ?? "").trim();
    if (faxTrap.length > 0) {
      return Response.json(
        { ok: false, error: "Review validation failed." },
        { status: 400, headers: SECURITY_HEADERS }
      );
    }

    const name = sanitizePlainText(String(formData.get("name") ?? ""), 60);
    const locationOrRole = sanitizePlainText(
      String(formData.get("locationOrRole") ?? ""),
      70
    );
    const productBought = sanitizePlainText(
      String(formData.get("productBought") ?? ""),
      80
    );
    const review = sanitizePlainText(String(formData.get("review") ?? ""), 800);
    const buyerTypeRaw = String(formData.get("buyerType") ?? "retail").trim();
    const buyerType: BuyerType = buyerTypeRaw === "bulk" ? "bulk" : "retail";

    const ratingRaw = Number(formData.get("rating") ?? 5);
    const rating =
      Number.isInteger(ratingRaw) && ratingRaw >= 1 && ratingRaw <= 5
        ? (ratingRaw as 1 | 2 | 3 | 4 | 5)
        : 5;

    if (name.length < 2) {
      return Response.json(
        { ok: false, error: "Please enter your name (at least 2 characters)." },
        { status: 400, headers: SECURITY_HEADERS }
      );
    }

    if (!ALLOWED_PRODUCTS_SET.has(productBought)) {
      return Response.json(
        { ok: false, error: "Please choose a valid product from the list." },
        { status: 400, headers: SECURITY_HEADERS }
      );
    }

    if (review.length < 15) {
      return Response.json(
        {
          ok: false,
          error:
            "Please share at least 15 characters describing your experience.",
        },
        { status: 400, headers: SECURITY_HEADERS }
      );
    }

    const photoEntries = formData
      .getAll("photos")
      .filter((entry): entry is File => entry instanceof File && entry.size > 0);

    if (photoEntries.length > MAX_PHOTOS) {
      return Response.json(
        {
          ok: false,
          error: `You may attach up to ${MAX_PHOTOS} photos per review.`,
        },
        { status: 400, headers: SECURITY_HEADERS }
      );
    }

    const safePhotoDataUrls: string[] = [];
    for (const file of photoEntries) {
      if (file.size > MAX_PHOTO_BYTES) {
        return Response.json(
          {
            ok: false,
            error: "Each uploaded image must be 2 MB or smaller.",
          },
          { status: 400, headers: SECURITY_HEADERS }
        );
      }

      const arrayBuffer = await file.arrayBuffer();
      const bytes = new Uint8Array(arrayBuffer);
      const detectedMime = detectSafeImageMime(bytes);
      if (!detectedMime) {
        return Response.json(
          {
            ok: false,
            error:
              "Only verified JPEG, PNG, or WebP photos are accepted for security.",
          },
          { status: 400, headers: SECURITY_HEADERS }
        );
      }

      const base64 = Buffer.from(bytes).toString("base64");
      safePhotoDataUrls.push(`data:${detectedMime};base64,${base64}`);
    }

    const savedReview = {
      id: `rev-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`,
      name,
      buyerType,
      locationOrRole:
        locationOrRole ||
        (buyerType === "bulk" ? "Verified Wholesale Buyer" : "Verified Buyer"),
      productBought,
      rating,
      review,
      createdAt: new Date().toISOString().slice(0, 10),
      photos: safePhotoDataUrls,
    };

    return Response.json(
      { ok: true, review: savedReview },
      { status: 201, headers: SECURITY_HEADERS }
    );
  } catch {
    return Response.json(
      { ok: false, error: "Could not process your review safely." },
      { status: 400, headers: SECURITY_HEADERS }
    );
  }
}
