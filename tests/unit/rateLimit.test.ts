import { describe, expect, it } from "vitest";
import { clientIp, createRateLimiter } from "@/lib/rateLimit";

describe("createRateLimiter()", () => {
  it("allows 5 attempts then blocks the 6th", () => {
    const limiter = createRateLimiter({ limit: 5, windowMs: 600_000 });
    const results = Array.from({ length: 6 }, () => limiter.consume("1.1.1.1"));
    expect(results).toEqual([true, true, true, true, true, false]);
  });

  it("tracks keys independently", () => {
    const limiter = createRateLimiter({ limit: 1, windowMs: 1000 });
    expect(limiter.consume("a")).toBe(true);
    expect(limiter.consume("b")).toBe(true);
    expect(limiter.consume("a")).toBe(false);
  });

  it("allows again after the window passes", () => {
    let now = 0;
    const limiter = createRateLimiter({ limit: 1, windowMs: 1000, now: () => now });
    expect(limiter.consume("a")).toBe(true);
    expect(limiter.consume("a")).toBe(false);
    now = 1001;
    expect(limiter.consume("a")).toBe(true);
  });
});

describe("clientIp()", () => {
  it("prefers the first x-forwarded-for entry", () => {
    expect(clientIp(new Headers({ "x-forwarded-for": "2.2.2.2, 3.3.3.3" }))).toBe("2.2.2.2");
  });
  it("falls back to unknown", () => {
    expect(clientIp(new Headers())).toBe("unknown");
  });
});
