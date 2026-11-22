import { describe, expect, it } from "vitest";
import type { CaseStudy } from "@/content/case-studies/types";
import type { MediaManifest } from "@/lib/media/manifest";
import {
  eventTypeOptions,
  getVisibleWork,
  resolveWork,
  slugifyEventType,
} from "@/lib/media/shared";
import {
  resolveTestimonial,
  getVisibleTestimonials,
  filterTestimonials,
  parseTestimonialEvent,
  compareTestimonials,
  isTestimonialVisible,
} from "@/lib/media/testimonials";

const on = { SHOW_SAMPLE_CONTENT: true };
const off = { SHOW_SAMPLE_CONTENT: false };

function study(
  slug: string,
  zone: "milestone" | "weddings",
  patch: Partial<CaseStudy> = {},
): CaseStudy {
  return {
    slug,
    zone,
    title: { en: slug },
    eventType: { en: "E" },
    summary: { en: "S" },
    challenge: { en: "C" },
    arrangements: [],
    outcome: { en: "O" },
    isSample: false,
    consentGiven: true,
    ...patch,
  };
}

describe("event types", () => {
  it("builds the event-type options from the data, once each", () => {
    const items = [
      { eventType: { en: "Wedding" } },
      { eventType: { en: "Engagement" } },
      { eventType: { en: "Wedding" } },
      { eventType: { en: "60th, 70th & 80th wedding ceremony" } },
    ];
    expect(eventTypeOptions(items)).toEqual([
      { slug: "wedding", label: "Wedding" },
      { slug: "engagement", label: "Engagement" },
      { slug: "60th-70th-and-80th-wedding-ceremony", label: "60th, 70th & 80th wedding ceremony" },
    ]);
    expect(slugifyEventType("80th wedding (Sathabhishekam)")).toBe("80th-wedding-sathabhishekam");
  });
});

describe("workSlug resolver", () => {
  const studies = [
    study("shown", "weddings"),
    study("no-consent", "weddings", { consentGiven: false }),
    study("sample-hidden", "weddings", { isSample: true }),
    study("milestone-sample", "milestone", { isSample: true }),
    study("milestone-real", "milestone"),
  ];

  it("finds a visible case study", () => {
    expect(resolveWork("weddings", "shown", { caseStudies: studies, flags: on })).toMatchObject({
      state: "visible",
      study: { slug: "shown" },
    });
  });

  it("reports one that exists but is hidden, without failing", () => {
    expect(resolveWork("weddings", "no-consent", { caseStudies: studies, flags: on }).state).toBe(
      "hidden",
    );
    expect(
      resolveWork("weddings", "sample-hidden", { caseStudies: studies, flags: off }).state,
    ).toBe("hidden");
    expect(
      resolveWork("weddings", "sample-hidden", { caseStudies: studies, flags: on }).state,
    ).toBe("visible");
    // Zone 2 never shows samples
    expect(
      resolveWork("milestone", "milestone-sample", { caseStudies: studies, flags: on }).state,
    ).toBe("hidden");
    expect(
      resolveWork("milestone", "milestone-real", { caseStudies: studies, flags: on }).state,
    ).toBe("visible");
  });

  it("reports a missing one, and a slug from another zone, as missing", () => {
    expect(resolveWork("weddings", "nope", { caseStudies: studies, flags: on }).state).toBe(
      "missing",
    );
    expect(resolveWork("milestone", "shown", { caseStudies: studies, flags: on }).state).toBe(
      "missing",
    );
  });

  it("returns a study only when it is visible", () => {
    expect(getVisibleWork("weddings", "shown", { caseStudies: studies, flags: on })?.slug).toBe(
      "shown",
    );
    expect(
      getVisibleWork("weddings", "no-consent", { caseStudies: studies, flags: on }),
    ).toBeUndefined();
    expect(
      getVisibleWork("weddings", undefined, { caseStudies: studies, flags: on }),
    ).toBeUndefined();
  });
});

describe("testimonials", () => {
  const manifest: MediaManifest = {
    services: {},
    images: {},
    videoCovers: {},
    testimonialPhotos: { "milestone/p.webp": { src: "/t/p.webp", width: 5, height: 5 } },
  };
  const base = {
    zone: "milestone" as const,
    name: { en: "N" },
    eventType: { en: "Wedding" },
    quote: { en: "Q" },
    consentGiven: true,
    isSample: false,
  };
  const make = (id: string, patch = {}) => resolveTestimonial({ ...base, id, ...patch }, manifest);

  it("resolves the photo from the manifest", () => {
    expect(make("a", { photo: "p.webp" }).photo?.src).toBe("/t/p.webp");
    expect(make("b", { photo: "gone.webp" }).photo).toBeUndefined();
  });

  it("hides items without consent and hidden samples", () => {
    const list = [make("a"), make("b", { consentGiven: false }), make("c", { isSample: true })];
    expect(getVisibleTestimonials({ list, flags: on }).map((t) => t.id)).toEqual(["a", "c"]);
    expect(getVisibleTestimonials({ list, flags: off }).map((t) => t.id)).toEqual(["a"]);
    expect(isTestimonialVisible(list[1]!, on)).toBe(false);
  });

  it("orders by `order`, then newest first, then file order", () => {
    const list = [
      make("late", { date: "2026-01" }),
      make("second", { order: 2 }),
      make("first", { order: 1 }),
      make("newest", { date: "2026-06" }),
      make("undated"),
    ];
    expect(getVisibleTestimonials({ list, flags: on }).map((t) => t.id)).toEqual([
      "first",
      "second",
      "newest",
      "late",
      "undated",
    ]);
    expect(compareTestimonials(make("x"), make("y"))).toBe(0);
  });

  it("filters by zone and event type", () => {
    const list = [
      make("m1"),
      make("m2", { eventType: { en: "Engagement" } }),
      resolveTestimonial({ ...base, id: "w1", zone: "weddings" }, manifest),
    ];
    expect(getVisibleTestimonials({ list, zone: "weddings", flags: on }).map((t) => t.id)).toEqual([
      "w1",
    ]);
    expect(filterTestimonials(list, { event: "engagement", zone: "all" }).map((t) => t.id)).toEqual(
      ["m2"],
    );
    expect(parseTestimonialEvent("engagement", list)).toBe("engagement");
    expect(parseTestimonialEvent("nope", list)).toBe("all");
    expect(parseTestimonialEvent(undefined, list)).toBe("all");
  });

  it("throws a message that names the testimonial when invalid", () => {
    expect(() => make("Bad Id")).toThrow(/Testimonial Bad Id/);
  });
});
