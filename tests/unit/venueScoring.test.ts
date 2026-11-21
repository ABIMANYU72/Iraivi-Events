import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  VENUE_CRITERIA,
  weightedPoints,
  weightedTotal,
} from "@/components/weddings-blog/venueScoring";
import { getAllPosts } from "@/lib/blog";

describe("venue scoring sheet", () => {
  const weights = VENUE_CRITERIA.map((c) => c.weight);

  it("has weights that add up to 100", () => {
    expect(weights.reduce((a, b) => a + b, 0)).toBe(100);
  });

  it("works out weighted points as (score / 5) x weight", () => {
    expect(weightedPoints(4, 10)).toBe(8);
    expect(weightedPoints(5, 20)).toBe(20);
  });

  it("totals the worked example in the post", () => {
    expect(weightedTotal([4, 5, 4, 3, 5, 4, 5, 4, 5], weights)).toBeCloseTo(86.0, 5);
    expect(weightedTotal([5, 3, 4, 5, 3, 4, 3, 3, 4], weights)).toBeCloseTo(77.6, 5);
    expect(weightedTotal([5, 5, 5, 5, 5, 5, 5, 5, 5], weights)).toBe(100);
  });

  it("ships the printable PDF the venue post links to", () => {
    const post = getAllPosts("weddings").find((p) => p.slug === "choosing-wedding-venue-checklist");
    expect(post?.pdf?.href).toBeTruthy();
    expect(existsSync(path.join(process.cwd(), "public", post!.pdf!.href))).toBe(true);
  });
});
