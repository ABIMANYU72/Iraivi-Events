import { describe, expect, it } from "vitest";
import { milestone } from "@/config/milestone";
import { getAllTestimonials, getVisibleTestimonials } from "@/lib/media/testimonials";
import { buildReviewJsonLd } from "@/lib/jsonld/milestoneReviews";

const milestoneTestimonials = getAllTestimonials().filter((item) => item.zone === "milestone");

describe("buildReviewJsonLd()", () => {
  it("is off by default: ENABLE_REVIEW_SCHEMA is false and nothing is emitted", () => {
    expect(milestone.ENABLE_REVIEW_SCHEMA).toBe(false);
    expect(buildReviewJsonLd(milestoneTestimonials)).toBeNull();
    expect(buildReviewJsonLd(milestoneTestimonials, false)).toBeNull();
  });

  it("emits one Review per consented testimonial when switched on, never a rating", () => {
    const data = buildReviewJsonLd(milestoneTestimonials, true);
    expect(data).toHaveLength(milestoneTestimonials.length);
    expect(data?.[0]).toMatchObject({
      "@type": "Review",
      author: { name: "Function 1 couple" },
    });
    expect(JSON.stringify(data)).not.toContain("AggregateRating");
    expect(JSON.stringify(data)).not.toContain("aggregateRating");
  });

  it("skips testimonials without consent", () => {
    const list = milestoneTestimonials.map((item, index) => ({
      ...item,
      consentGiven: index !== 0,
    }));
    expect(buildReviewJsonLd(list, true)).toHaveLength(milestoneTestimonials.length - 1);
    expect(getVisibleTestimonials({ zone: "milestone", list })).toHaveLength(
      milestoneTestimonials.length - 1,
    );
    expect(
      buildReviewJsonLd(
        list.map((i) => ({ ...i, consentGiven: false })),
        true,
      ),
    ).toBeNull();
  });
});
