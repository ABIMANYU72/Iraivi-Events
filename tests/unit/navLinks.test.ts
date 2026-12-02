import { describe, expect, it } from "vitest";
import { getFooterLinks, getNavbarItems, type Zone } from "@/config/navigation";

const ZONES: Array<[Zone, string]> = [
  ["main", ""],
  ["milestone", "/60th-wedding-thirukadaiyur"],
  ["weddings", "/weddings"],
];

describe("navbar links with the Gallery", () => {
  it.each(ZONES)(
    "%s: Home, About, Services, Celebrations, Gallery, Testimonials, Contact, Blog, FAQs",
    (zone, base) => {
      const items = getNavbarItems(zone, {
        ENABLE_BLOG: true,
        ENABLE_GALLERY: true,
        ENABLE_TESTIMONIALS: true,
      });
      expect(items.map((item) => item.label)).toEqual([
        "Home",
        "About",
        "Services",
        "Celebrations",
        "Gallery",
        "Testimonials",
        "Contact",
        "Blog",
        "FAQs",
      ]);
      expect(items.find((item) => item.label === "Gallery")?.href).toBe(`${base}/gallery`);
      expect(items.find((item) => item.label === "Testimonials")?.href).toBe(
        `${base}/testimonials`,
      );
    },
  );

  it.each(ZONES)(
    "%s: Gallery sits right after Celebrations, then Testimonials, Contact and Blog",
    (zone) => {
      const labels = getNavbarItems(zone).map((item) => item.label);
      const gallery = labels.indexOf("Gallery");
      expect(labels[gallery - 1]).toBe("Celebrations");
      expect(labels[gallery + 1]).toBe("Testimonials");
      expect(labels[gallery + 2]).toBe("Contact");
      expect(labels[gallery + 3]).toBe("Blog");
    },
  );

  it.each(ZONES)("%s: ENABLE_GALLERY=false hides the Gallery link and nothing else", (zone) => {
    const labels = getNavbarItems(zone, { ENABLE_BLOG: true, ENABLE_GALLERY: false }).map(
      (item) => item.label,
    );
    expect(labels).toEqual([
      "Home",
      "About",
      "Services",
      "Celebrations",
      "Testimonials",
      "Contact",
      "Blog",
      "FAQs",
    ]);
  });

  it.each(ZONES)("%s: the Blog and Gallery flags work together", (zone) => {
    expect(
      getNavbarItems(zone, { ENABLE_BLOG: false, ENABLE_GALLERY: false }).map((i) => i.label),
    ).toEqual(["Home", "About", "Services", "Celebrations", "Testimonials", "Contact", "FAQs"]);
    expect(
      getNavbarItems(zone, { ENABLE_BLOG: false, ENABLE_GALLERY: true }).map((i) => i.label),
    ).toEqual([
      "Home",
      "About",
      "Services",
      "Celebrations",
      "Gallery",
      "Testimonials",
      "Contact",
      "FAQs",
    ]);
  });

  it("leaves the Gallery on when only the blog flag is passed (the default is on)", () => {
    expect(getNavbarItems("main", { ENABLE_BLOG: true }).map((i) => i.label)).toContain("Gallery");
  });
});

describe("footer links with the Gallery", () => {
  it.each(ZONES)(
    "%s: COMPANY is Home, About, Contact, Celebrations, Gallery, Testimonials",
    (zone, base) => {
      const { company } = getFooterLinks(zone, { ENABLE_GALLERY: true, ENABLE_TESTIMONIALS: true });
      expect(company.map((item) => item.label)).toEqual([
        "Home",
        "About",
        "Contact",
        "Celebrations",
        "Gallery",
        "Testimonials",
      ]);
      expect(company.find((item) => item.label === "Gallery")?.href).toBe(`${base}/gallery`);
    },
  );

  it.each(ZONES)("%s: ENABLE_GALLERY=false hides the footer Gallery link", (zone) => {
    const { company } = getFooterLinks(zone, { ENABLE_GALLERY: false });
    expect(company.map((item) => item.label)).not.toContain("Gallery");
    expect(company.map((item) => item.label)).toContain("Testimonials");
  });
});
