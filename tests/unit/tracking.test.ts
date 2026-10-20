import { describe, expect, it } from "vitest";
import { resolveTracking } from "@/lib/tracking";

const base = { isProduction: true, directGa4: false, directClarity: false };

describe("resolveTracking()", () => {
  it("loads nothing without IDs", () => {
    expect(resolveTracking(base)).toEqual({});
  });

  it("loads nothing in development even with IDs", () => {
    expect(resolveTracking({ ...base, isProduction: false, gtmId: "GTM-ABC123" })).toEqual({});
  });

  it("loads GTM in production when the ID is set", () => {
    expect(resolveTracking({ ...base, gtmId: "GTM-ABC123" })).toEqual({ gtmId: "GTM-ABC123" });
  });

  it("ignores GA4 and Clarity IDs unless the direct flags are on", () => {
    const input = { ...base, ga4Id: "G-1", clarityId: "c1" };
    expect(resolveTracking(input)).toEqual({});
    expect(resolveTracking({ ...input, directGa4: true, directClarity: true })).toEqual({
      ga4Id: "G-1",
      clarityId: "c1",
    });
  });

  it("emits the Search Console token whenever set", () => {
    expect(resolveTracking({ ...base, isProduction: false, gscVerification: "tok" })).toEqual({
      gscVerification: "tok",
    });
  });
});
