interface InquiryPayload {
  name?: string;
  company?: string;
  phone?: string;
  website?: string;
  email?: string;
  topic?: string;
  notes?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as InquiryPayload;

    const name = body.name?.trim() ?? "";
    const company = body.company?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const website = body.website?.trim() ?? "";
    const email = body.email?.trim() ?? "";

    if (!name || !company || !phone || !website) {
      return Response.json(
        {
          ok: false,
          error:
            "Please enter your name, company name, phone number, and website to unlock meeting scheduling.",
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

    const referenceId = `BAMU-INQ-${Math.floor(100000 + Math.random() * 900000)}`;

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
