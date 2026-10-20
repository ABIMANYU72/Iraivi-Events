import { NextResponse } from "next/server";
import { logger } from "@/lib/logger";
import { sendEnquiryEmail } from "@/lib/mailer";
import { clientIp } from "@/lib/rateLimit";
import { enquiryLimiter } from "@/lib/enquiryLimiter";
import { collectFieldErrors, enquirySchema } from "@/lib/validators";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 10_000;

export type EnquiryResponse =
  | { ok: true }
  | { ok: false; code: "validation"; errors: Record<string, string> }
  | { ok: false; code: "rate_limited" | "server" };

function respond(body: EnquiryResponse, status: number) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  const ip = clientIp(request.headers);
  if (!enquiryLimiter.consume(ip)) {
    logger.warn({ outcome: "rate_limited" }, "enquiry.rate_limited");
    return respond({ ok: false, code: "rate_limited" }, 429);
  }

  let payload: unknown;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) return respond({ ok: false, code: "server" }, 413);
    payload = JSON.parse(raw);
  } catch {
    return respond({ ok: false, code: "server" }, 400);
  }

  // Honeypot: pretend success so bots learn nothing, and send nothing.
  const honeypot = (payload as { website?: unknown } | null)?.website;
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    logger.info({ outcome: "honeypot" }, "enquiry.honeypot");
    return respond({ ok: true }, 200);
  }

  const parsed = enquirySchema.safeParse(payload);
  if (!parsed.success) {
    logger.info({ outcome: "invalid" }, "enquiry.invalid");
    return respond(
      { ok: false, code: "validation", errors: collectFieldErrors(parsed.error) },
      422,
    );
  }

  try {
    const result = await sendEnquiryEmail(parsed.data);
    logger.info({ outcome: result, source: parsed.data.source }, "enquiry.processed");
    return respond({ ok: true }, 200);
  } catch (error) {
    logger.error(
      { outcome: "failed", source: parsed.data.source, errorName: (error as Error).name },
      "enquiry.failed",
    );
    return respond({ ok: false, code: "server" }, 500);
  }
}
