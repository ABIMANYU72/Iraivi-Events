import { describe, expect, it } from "vitest";
import { EnvValidationError, parseEnv } from "@/lib/env";

describe("parseEnv()", () => {
  it("accepts an empty development environment with defaults", () => {
    const env = parseEnv({ NODE_ENV: "development" });
    expect(env.SMTP_PORT).toBe(465);
    expect(env.SITE_INDEXABLE).toBe(false);
    expect(env.NEXT_PUBLIC_GTM_ID).toBeUndefined();
  });

  it("requires SMTP settings in production with a readable message", () => {
    expect(() => parseEnv({ NODE_ENV: "production" })).toThrowError(EnvValidationError);
    try {
      parseEnv({ NODE_ENV: "production" });
    } catch (error) {
      expect((error as Error).message).toContain("SMTP_HOST: is required when NODE_ENV=production");
      expect((error as Error).message).toContain(".env.example");
    }
  });

  it("rejects malformed values", () => {
    expect(() => parseEnv({ NODE_ENV: "development", NEXT_PUBLIC_SITE_URL: "not a url" })).toThrow(
      /NEXT_PUBLIC_SITE_URL/,
    );
    expect(() => parseEnv({ NODE_ENV: "development", SMTP_PORT: "abc" })).toThrow(/SMTP_PORT/);
  });

  it("passes with full production SMTP config", () => {
    const env = parseEnv({
      NODE_ENV: "production",
      SMTP_HOST: "smtp.example.com",
      SMTP_USER: "user",
      SMTP_PASS: "pass",
      SITE_INDEXABLE: "true",
    });
    expect(env.SITE_INDEXABLE).toBe(true);
  });
});
