import { describe, expect, it } from "vitest";
import { buildMilestoneBreadcrumb } from "@/lib/jsonld/milestoneBreadcrumb";
import { buildMilestoneLocalBusinessJsonLd } from "@/lib/jsonld/milestoneBusiness";

describe("buildMilestoneLocalBusinessJsonLd()", () => {
  const data = buildMilestoneLocalBusinessJsonLd();

  it("uses the real street address, phone, area served and social links", () => {
    expect(data["@type"]).toBe("LocalBusiness");
    expect(data.telephone).toBe("+919962840408");
    expect(data.address).toEqual({
      "@type": "PostalAddress",
      streetAddress: "159-A, Pattamangala Street, Next to TRENDS",
      addressLocality: "Mayiladuthurai",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    });
    expect(data.areaServed).toEqual(["Thirukkadaiyur", "Mayiladuthurai"]);
    expect(data.sameAs).toContain("https://www.instagram.com/60th.80thwedding");
    expect(data.sameAs).toHaveLength(4);
  });

  it("has no opening hours and no rating", () => {
    const keys = Object.keys(data);
    expect(keys).not.toContain("openingHours");
    expect(keys).not.toContain("openingHoursSpecification");
    expect(keys).not.toContain("aggregateRating");
    expect(JSON.stringify(data)).not.toContain("aggregateRating");
  });
});

describe("buildMilestoneBreadcrumb()", () => {
  it("is Home > Milestone Weddings > page", () => {
    const data = buildMilestoneBreadcrumb([
      { name: "Our Works", path: "/60th-wedding-thirukkadaiyur/ourworks" },
    ]);
    expect(data.itemListElement.map((i) => i.name)).toEqual([
      "Home",
      "60th, 70th & 80th Wedding Ceremonies",
      "Our Works",
    ]);
    expect(data.itemListElement[1]?.item).toMatch(/\/60th-wedding-thirukkadaiyur$/);
  });
});

import { buildWeddingsLocalBusinessJsonLd } from "@/lib/jsonld/milestoneBusiness";
import { buildWeddingsBreadcrumb } from "@/lib/jsonld/weddingsBreadcrumb";

describe("Zone 3 structured data", () => {
  it("LocalBusiness uses the real address and the weddings URL, with no hours or rating", () => {
    const data = buildWeddingsLocalBusinessJsonLd();
    expect(data.url).toMatch(/\/weddings$/);
    expect(data.areaServed).toEqual(["Mayiladuthurai", "Thirukkadaiyur"]);
    expect(data.address.streetAddress).toBe("159-A, Pattamangala Street, Next to TRENDS");
    expect(data.sameAs).toHaveLength(4);
    expect(Object.keys(data)).not.toContain("openingHours");
    expect(Object.keys(data)).not.toContain("aggregateRating");
  });

  it("breadcrumb is Home > Weddings by Iraivi Events > page", () => {
    const data = buildWeddingsBreadcrumb([{ name: "Our Works", path: "/weddings/ourworks" }]);
    expect(data.itemListElement.map((i) => i.name)).toEqual([
      "Home",
      "Weddings by Iraivi Events",
      "Our Works",
    ]);
  });
});
