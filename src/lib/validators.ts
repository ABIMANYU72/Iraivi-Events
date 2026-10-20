import { z } from "zod";
import { enquiryContent, MESSAGE_MAX_LENGTH } from "@/content/main/enquiry";
import { t } from "@/lib/utils";

/** Remove control characters and angle brackets; collapse whitespace on single-line fields. */
export function sanitizeText(value: string, { multiline = false } = {}): string {
  const noControl = Array.from(value)
    .filter((char) => {
      const code = char.charCodeAt(0);
      const isAllowedWhitespace = code === 9 || code === 10 || code === 13;
      return isAllowedWhitespace || (code > 31 && code !== 127);
    })
    .join("");
  const noTags = noControl.replace(/[<>]/g, "");
  const normalised = multiline
    ? noTags.replace(/\r\n?/g, "\n").replace(/\n{3,}/g, "\n\n")
    : noTags.replace(/\s+/g, " ");
  return normalised.trim();
}

/** Accepts 10-digit Indian mobile numbers (starting 6-9) with an optional +91 prefix. */
export function normalizeIndianMobile(input: string): string | null {
  const compact = input.replace(/[\s-]/g, "");
  const match = /^(?:\+91)?([6-9]\d{9})$/.exec(compact);
  return match?.[1] ?? null;
}

const messages = {
  name: t(enquiryContent.validation.name),
  phone: t(enquiryContent.validation.phone),
  consent: t(enquiryContent.validation.consent),
  eventType: t(enquiryContent.validation.eventType),
  date: t(enquiryContent.validation.date),
  guestCount: t(enquiryContent.validation.guestCount),
  venueStatus: t(enquiryContent.validation.venueStatus),
  serviceInterest: t(enquiryContent.validation.serviceInterest),
  message: t(enquiryContent.validation.message),
};

const GUEST_COUNT_VALUES: string[] = enquiryContent.guestCountOptions.map((option) => t(option));

const VENUE_STATUS_VALUES: string[] = enquiryContent.venueStatusOptions.map((option) => t(option));
const SERVICE_INTEREST_VALUES: string[] = enquiryContent.serviceInterestOptions.map((option) =>
  t(option),
);

const isRealDate = (value: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
};

export const enquirySchema = z.object({
  name: z
    .string(messages.name)
    .transform((v) => sanitizeText(v))
    .pipe(z.string().min(1, messages.name).max(100, messages.name)),
  phone: z.string(messages.phone).transform((v, ctx) => {
    const normalised = normalizeIndianMobile(v);
    if (!normalised) {
      ctx.addIssue({ code: "custom", message: messages.phone });
      return z.NEVER;
    }
    return normalised;
  }),
  eventType: z
    .string(messages.eventType)
    .transform((v) => sanitizeText(v))
    .pipe(z.string().min(1, messages.eventType).max(100, messages.eventType)),
  preferredDate: z
    .string()
    .optional()
    .transform((v) => (v ? v.trim() : ""))
    .refine((v) => v === "" || isRealDate(v), messages.date),
  guestCount: z
    .string()
    .optional()
    .transform((v) => sanitizeText(v ?? ""))
    .refine((v) => v === "" || GUEST_COUNT_VALUES.includes(v), messages.guestCount),
  venueStatus: z
    .string()
    .optional()
    .transform((v) => sanitizeText(v ?? ""))
    .refine((v) => v === "" || VENUE_STATUS_VALUES.includes(v), messages.venueStatus),
  /** Checkbox group: every value must be one of the listed services */
  serviceInterest: z
    .array(z.string())
    .max(SERVICE_INTEREST_VALUES.length)
    .optional()
    .transform((list) => Array.from(new Set((list ?? []).map((item) => sanitizeText(item)))))
    .refine(
      (list) => list.every((item) => SERVICE_INTEREST_VALUES.includes(item)),
      messages.serviceInterest,
    ),
  message: z
    .string()
    .optional()
    .transform((v) => sanitizeText(v ?? "", { multiline: true }))
    .pipe(z.string().max(MESSAGE_MAX_LENGTH, messages.message)),
  consent: z.literal(true, { error: messages.consent }),
  /** Honeypot: real users never see or fill it. */
  website: z.string().optional(),
  source: z.string().regex(/^[a-z0-9-]{1,40}$/, "Invalid source"),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
export type EnquiryData = z.output<typeof enquirySchema>;

export type EnquiryField =
  | "name"
  | "phone"
  | "eventType"
  | "preferredDate"
  | "guestCount"
  | "venueStatus"
  | "serviceInterest"
  | "message"
  | "consent";

/** First error message per field, for inline display. */
export function collectFieldErrors(error: z.ZodError): Partial<Record<EnquiryField, string>> {
  const result: Partial<Record<EnquiryField, string>> = {};
  for (const issue of error.issues) {
    const field = issue.path[0] as EnquiryField | undefined;
    if (field && !(field in result)) result[field] = issue.message;
  }
  return result;
}
