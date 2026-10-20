import nodemailer from "nodemailer";
import { getEnv } from "@/lib/env";
import { logger } from "@/lib/logger";
import type { EnquiryData } from "@/lib/validators";

export type SendResult = "sent" | "skipped";

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function buildEnquiryEmail(data: EnquiryData) {
  const rows: Array<[string, string]> = [
    ["Name", data.name],
    ["Phone", data.phone],
    ["Celebration", data.eventType],
    ["Preferred date", data.preferredDate || "Not given"],
    ...(data.guestCount ? ([["Guests", data.guestCount]] as Array<[string, string]>) : []),
    ...(data.venueStatus ? ([["Venue", data.venueStatus]] as Array<[string, string]>) : []),
    ...(data.serviceInterest.length > 0
      ? ([["Services", data.serviceInterest.join(", ")]] as Array<[string, string]>)
      : []),
    ["Message", data.message || "None"],
    ["Source", data.source],
  ];
  const text = rows.map(([label, value]) => `${label}: ${value}`).join("\n");
  const html = `<table>${rows
    .map(
      ([label, value]) =>
        `<tr><th align="left">${label}</th><td>${escapeHtml(value).replace(/\n/g, "<br>")}</td></tr>`,
    )
    .join("")}</table>`;
  return { subject: `New enquiry: ${data.eventType}`, text, html };
}

/**
 * Sends the enquiry by SMTP. With no SMTP configured (development only, because production
 * requires it) the send is skipped and logged without personal data.
 */
export async function sendEnquiryEmail(data: EnquiryData): Promise<SendResult> {
  const env = getEnv();
  if (!env.SMTP_HOST || !env.SMTP_USER || !env.SMTP_PASS) {
    logger.info({ source: data.source }, "enquiry.dev_skip");
    return "skipped";
  }

  const transporter = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_SECURE,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
  });
  await transporter.sendMail({
    from: env.ENQUIRY_FROM_EMAIL,
    to: env.ENQUIRY_TO_EMAIL,
    ...buildEnquiryEmail(data),
  });
  return "sent";
}
