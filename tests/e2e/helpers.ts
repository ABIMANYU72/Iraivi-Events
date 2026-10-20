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

export async function fillEnquiry(
  page: Page,
  values: { name: string; phone: string; eventType: string; message?: string },
) {
  await page.getByLabel("Your name").fill(values.name);
  await page.getByLabel("Phone number").fill(values.phone);
  await page.getByLabel("Type of celebration").selectOption(values.eventType);
  if (values.message) await page.getByLabel("Message (optional)").fill(values.message);
  await page.getByLabel("I agree to be contacted about my enquiry.").check();
}
