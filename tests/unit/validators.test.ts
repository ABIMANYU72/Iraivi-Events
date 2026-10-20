import { describe, expect, it } from "vitest";
import {
  collectFieldErrors,
  enquirySchema,
  normalizeIndianMobile,
  sanitizeText,
} from "@/lib/validators";

const valid = {
  name: "Asha Kumar",
  phone: "9962840408",
  eventType: "60th wedding",
  preferredDate: "",
  message: "",
  consent: true as const,
  source: "main-home",
};

describe("normalizeIndianMobile()", () => {
  it.each([
    ["9962840408", "9962840408"],
    ["+91 99628 40408", "9962840408"],
    ["+919962840408", "9962840408"],
    ["99628-40408", "9962840408"],
  ])("accepts %s", (input, expected) => {
    expect(normalizeIndianMobile(input)).toBe(expected);
  });

  it.each(["12345", "5962840408", "99628404089", "abcdefghij", "+1 9962840408", ""])(
    "rejects %s",
    (input) => {
      expect(normalizeIndianMobile(input)).toBeNull();
    },
  );
});

describe("sanitizeText()", () => {
  it("strips angle brackets and control characters", () => {
    expect(sanitizeText("<b>Asha</b>\u0007")).toBe("bAsha/b");
  });
  it("collapses whitespace on single-line fields and keeps newlines on multiline", () => {
    expect(sanitizeText("a   b\n c")).toBe("a b c");
    expect(sanitizeText("a\n\n\n\nb", { multiline: true })).toBe("a\n\nb");
  });
});

describe("enquirySchema", () => {
  it("accepts a valid enquiry and normalises the phone", () => {
    const result = enquirySchema.safeParse({ ...valid, phone: "+91 99628 40408" });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.phone).toBe("9962840408");
  });

  it("rejects an empty name with the exact copy", () => {
    const result = enquirySchema.safeParse({ ...valid, name: "   " });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(collectFieldErrors(result.error).name).toBe("Please enter your name.");
    }
  });

  it("rejects an invalid phone with the exact copy", () => {
    const result = enquirySchema.safeParse({ ...valid, phone: "12345" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(collectFieldErrors(result.error).phone).toBe(
        "Please enter a valid 10-digit mobile number.",
      );
    }
  });

  it("requires consent and an event type", () => {
    const result = enquirySchema.safeParse({ ...valid, consent: false, eventType: "" });
    expect(result.success).toBe(false);
    if (!result.success) {
      const errors = collectFieldErrors(result.error);
      expect(errors.consent).toBe("Please tick the consent box.");
      expect(errors.eventType).toBe("Please choose a celebration type.");
    }
  });

  it("limits the message to 1000 characters", () => {
    expect(enquirySchema.safeParse({ ...valid, message: "a".repeat(1000) }).success).toBe(true);
    expect(enquirySchema.safeParse({ ...valid, message: "a".repeat(1001) }).success).toBe(false);
  });

  it("validates optional dates", () => {
    expect(enquirySchema.safeParse({ ...valid, preferredDate: "2026-12-01" }).success).toBe(true);
    expect(enquirySchema.safeParse({ ...valid, preferredDate: "2026-13-45" }).success).toBe(false);
  });

  it("rejects a malformed source", () => {
    expect(enquirySchema.safeParse({ ...valid, source: "Bad Source!" }).success).toBe(false);
  });
});
