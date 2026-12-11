interface BulkInquiryPayload {
  contactName?: string;
  companyName?: string;
  phone?: string;
  email?: string;
  selectedVariants?: string[];
  volumeTier?: string;
  packagingType?: string;
  destination?: string;
  requestSampleKit?: boolean;
  notes?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as BulkInquiryPayload;

    const contactName = body.contactName?.trim() ?? "";
    const companyName = body.companyName?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const destination = body.destination?.trim() ?? "";
    const selectedVariants = Array.isArray(body.selectedVariants)
      ? body.selectedVariants.filter((v) => typeof v === "string" && v.trim())
      : [];

    if (!contactName || !companyName || !phone || !destination) {
      return Response.json(
        {
          ok: false,
          error:
            "Please complete contact name, company name, phone/WhatsApp, and destination.",
        },
        { status: 400 }
      );
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (selectedVariants.length === 0) {
      return Response.json(
        {
          ok: false,
          error: "Please select at least one bamboo salt roast and form.",
        },
        { status: 400 }
      );
    }

    const referenceId = `BAMU-BLK-${Math.floor(100000 + Math.random() * 900000)}`;

    return Response.json({
      ok: true,
      referenceId,
      receivedAt: new Date().toISOString(),
    });
  } catch {
    return Response.json(
      { ok: false, error: "Invalid inquiry payload." },
      { status: 400 }
    );
  }
}
