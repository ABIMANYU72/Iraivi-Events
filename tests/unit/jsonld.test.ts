import { describe, expect, it } from "vitest";
import { serializeJsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld/breadcrumb";
import { buildLocalBusinessJsonLd, formatOpeningHours } from "@/lib/jsonld/localBusiness";

describe("buildBreadcrumbJsonLd()", () => {
  it("prepends Home, numbers items from 1 and uses absolute URLs", () => {
    const data = buildBreadcrumbJsonLd([{ name: "Services", path: "/services" }]);
    expect(data["@type"]).toBe("BreadcrumbList");
    expect(data.itemListElement.map((i) => [i.position, i.name])).toEqual([
      [1, "Home"],
      [2, "Services"],
    ]);
    expect(data.itemListElement[1]?.item).toMatch(/^https?:\/\/.+\/services$/);
  });
});

describe("buildLocalBusinessJsonLd()", () => {
  it("includes the required business fields from config", () => {
    const data = buildLocalBusinessJsonLd();
    expect(data["@type"]).toBe("LocalBusiness");
    expect(data.name).toBe("Iraivi Events");
    expect(data.telephone).toBe("+919962840408");
    expect(data.email).toBe("atozthirukkadaiyur@gmail.com");
    expect(data.areaServed).toEqual(["Mayiladuthurai", "Thirukadaiyur", "Tamil Nadu"]);
    expect(data.address).toEqual({
      "@type": "PostalAddress",
      addressLocality: "Thirukadaiyur",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    });
    expect(data.openingHours).toBe("Mo-Su 09:00-20:00");
  });
});

describe("formatOpeningHours()", () => {
  it("formats a weekday range and a single day", () => {
    expect(
      formatOpeningHours({
        dayOfWeek: ["Monday", "Tuesday", "Wednesday"],
        opens: "10:00",
        closes: "18:00",
      }),
    ).toBe("Mo-We 10:00-18:00");
    expect(formatOpeningHours({ dayOfWeek: ["Sunday"], opens: "10:00", closes: "12:00" })).toBe(
      "Su 10:00-12:00",
    );
  });
});

describe("serializeJsonLd()", () => {
  it("escapes < so content cannot close the script tag", () => {
    const out = serializeJsonLd({ name: "</script><b>x" });
    expect(out).not.toContain("</script>");
    expect(JSON.parse(out).name).toBe("</script><b>x");
  });
});
