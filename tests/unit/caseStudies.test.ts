import { describe, expect, it } from "vitest";
import type { CaseStudy } from "@/content/case-studies/types";
import {
  getCaseStudyBySlug,
  getVisibleCaseStudies,
  isCaseStudyVisible,
  parseZoneFilter,
} from "@/lib/caseStudies";

function make(overrides: Partial<CaseStudy>): CaseStudy {
  return {
    slug: "x",
    title: { en: "Title" },
    zone: "milestone",
    eventType: { en: "60th wedding" },
    summary: { en: "s" },
    challenge: { en: "c" },
    arrangements: [{ en: "a" }],
    outcome: { en: "o" },
    isSample: false,
    consentGiven: true,
    ...overrides,
  };
}

const list: CaseStudy[] = [
  make({ slug: "real-milestone", zone: "milestone" }),
  make({ slug: "real-wedding", zone: "weddings" }),
  make({ slug: "sample-milestone", zone: "milestone", isSample: true }),
  make({ slug: "no-consent", zone: "weddings", consentGiven: false }),
  make({ slug: "sample-no-consent", isSample: true, consentGiven: false }),
];

const samplesOn = { SHOW_SAMPLE_CONTENT: true };
const samplesOff = { SHOW_SAMPLE_CONTENT: false };

describe("isCaseStudyVisible()", () => {
  it("never shows entries without client consent", () => {
    expect(isCaseStudyVisible(make({ consentGiven: false }), samplesOn)).toBe(false);
    expect(isCaseStudyVisible(make({ consentGiven: false, isSample: true }), samplesOn)).toBe(
      false,
    );
  });

  it("shows samples only while SHOW_SAMPLE_CONTENT is on", () => {
    expect(isCaseStudyVisible(make({ isSample: true }), samplesOn)).toBe(true);
    expect(isCaseStudyVisible(make({ isSample: true }), samplesOff)).toBe(false);
  });

  it("always shows real consented entries", () => {
    expect(isCaseStudyVisible(make({}), samplesOff)).toBe(true);
  });
});

describe("getVisibleCaseStudies()", () => {
  it("excludes non-consented entries and keeps samples when the flag is on", () => {
    const slugs = getVisibleCaseStudies({ list, flags: samplesOn }).map((s) => s.slug);
    expect(slugs).toEqual(["real-milestone", "real-wedding", "sample-milestone"]);
  });

  it("hides samples when the flag is off", () => {
    const slugs = getVisibleCaseStudies({ list, flags: samplesOff }).map((s) => s.slug);
    expect(slugs).toEqual(["real-milestone", "real-wedding"]);
  });

  it("filters by zone", () => {
    expect(
      getVisibleCaseStudies({ list, flags: samplesOn, zone: "milestone" }).map((s) => s.slug),
    ).toEqual(["real-milestone", "sample-milestone"]);
    expect(
      getVisibleCaseStudies({ list, flags: samplesOn, zone: "weddings" }).map((s) => s.slug),
    ).toEqual(["real-wedding"]);
    expect(getVisibleCaseStudies({ list, flags: samplesOn, zone: "all" })).toHaveLength(3);
  });

  it("returns an empty list when everything is hidden", () => {
    const onlySamples = [make({ slug: "s", isSample: true })];
    expect(getVisibleCaseStudies({ list: onlySamples, flags: samplesOff })).toEqual([]);
  });
});

describe("getCaseStudyBySlug()", () => {
  it("does not resolve hidden entries", () => {
    expect(getCaseStudyBySlug("no-consent", { list, flags: samplesOn })).toBeUndefined();
    expect(getCaseStudyBySlug("sample-milestone", { list, flags: samplesOff })).toBeUndefined();
    expect(getCaseStudyBySlug("real-wedding", { list, flags: samplesOff })?.slug).toBe(
      "real-wedding",
    );
  });
});

describe("parseZoneFilter()", () => {
  it("accepts the two zones and falls back to all", () => {
    expect(parseZoneFilter("milestone")).toBe("milestone");
    expect(parseZoneFilter("weddings")).toBe("weddings");
    expect(parseZoneFilter("other")).toBe("all");
    expect(parseZoneFilter(undefined)).toBe("all");
    expect(parseZoneFilter(["weddings", "milestone"])).toBe("weddings");
  });
});
