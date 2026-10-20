import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import type { Page } from "@playwright/test";

const mailDir = path.join(process.cwd(), ".e2e-mail");

export type SinkMail = { subject: string; to: string; from: string; text: string };

export function readMails(): SinkMail[] {
  try {
    return readdirSync(mailDir)
      .filter((file) => file.endsWith(".json"))
      .sort()
      .map((file) => JSON.parse(readFileSync(path.join(mailDir, file), "utf8")) as SinkMail);
  } catch {
    return [];
  }
}

/** A random client IP so tests do not share the in-memory rate limit. */
export function randomIp(): string {
  const octet = () => 1 + Math.floor(Math.random() * 250);
  return `10.${octet()}.${octet()}.${octet()}`;
}

export async function useFreshIp(page: Page): Promise<string> {
  const ip = randomIp();
  await page.setExtraHTTPHeaders({ "x-forwarded-for": ip });
  return ip;
}

type EnquiryLabels = { name: string; phone: string; eventType: string; message: string };

const ZONE1_LABELS: EnquiryLabels = {
  name: "Your name",
  phone: "Phone number",
  eventType: "Type of celebration",
  message: "Message (optional)",
};

/** Labels used by the Zone 2 form */
export const ZONE2_LABELS: EnquiryLabels = {
  name: "Your Name",
  phone: "Your Phone Number",
  eventType: "Ceremony",
  message: "Your Message",
};

export async function fillEnquiry(
  page: Page,
  values: { name: string; phone: string; eventType: string; message?: string },
  labels: EnquiryLabels = ZONE1_LABELS,
) {
  await page.getByLabel(labels.name, { exact: true }).fill(values.name);
  await page.getByLabel(labels.phone, { exact: true }).fill(values.phone);
  await page.getByLabel(labels.eventType, { exact: true }).selectOption(values.eventType);
  if (values.message) await page.getByLabel(labels.message, { exact: true }).fill(values.message);
  await page.getByLabel("I agree to be contacted about my enquiry.").check();
}
