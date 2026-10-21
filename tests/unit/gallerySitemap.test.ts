import { describe, expect, it } from "vitest";
import { buildSitemap } from "@/lib/sitemap";
import type { ResolvedAlbum } from "@/lib/media/albums";
import type { ResolvedTestimonial } from "@/lib/media/testimonials";

const flags = {
  ENABLE_BLOG: true,
  SHOW_SAMPLE_CONTENT: true,
  ENABLE_GALLERY: true,
  ENABLE_TESTIMONIALS: true,
};

const album = (patch: Partial<ResolvedAlbum>): ResolvedAlbum => ({
  slug: "a",
  zone: "weddings",
  title: { en: "A" },
  eventType: { en: "Wedding" },
  summary: { en: "S" },
  photos: [],
  videos: [],
  consentGiven: true,
  isSample: false,
  ...patch,
});
const testimonial = (patch: Partial<ResolvedTestimonial>): ResolvedTestimonial => ({
  id: "t",
  zone: "weddings",
  name: { en: "N" },
  eventType: { en: "Wedding" },
  quote: { en: "Q" },
  consentGiven: true,
  isSample: false,
  ...patch,
});

const BASE = "http://localhost:3000";
const paths = (options: Parameters<typeof buildSitemap>[0]) =>
  buildSitemap({ base: BASE, ...options }).map((entry) => entry.url.replace(BASE, ""));

describe("sitemap: gallery and testimonials", () => {
  const albums = [
    album({ slug: "wedding-one" }),
    album({ slug: "ceremony-one", zone: "milestone" }),
    album({ slug: "no-consent", consentGiven: false }),
    album({ slug: "hidden-sample", isSample: true }),
    album({ slug: "dev-fixture-album", fixture: true }),
  ];
  const testimonials = [
    testimonial({ id: "w" }),
    testimonial({ id: "m", zone: "milestone" }),
    testimonial({ id: "fx", fixture: true, zone: "weddings" }),
  ];

  it("lists each zone's gallery index and visible albums, and the testimonials pages", () => {
    const list = paths({ flags, albums, testimonials });
    expect(list).toEqual(
      expect.arrayContaining([
        "/gallery",
        "/testimonials",
        "/weddings/gallery",
        "/weddings/gallery/wedding-one",
        "/weddings/gallery/hidden-sample",
        "/weddings/testimonials",
        "/60th-wedding-thirukkadaiyur/gallery",
        "/60th-wedding-thirukkadaiyur/gallery/ceremony-one",
        "/60th-wedding-thirukkadaiyur/testimonials",
      ]),
    );
  });

  it("never lists albums without consent, hidden samples or dev fixtures", () => {
    const list = paths({ flags: { ...flags, SHOW_SAMPLE_CONTENT: false }, albums, testimonials });
    expect(list).not.toContain("/weddings/gallery/no-consent");
    expect(list).not.toContain("/weddings/gallery/hidden-sample");
    expect(list).not.toContain("/weddings/gallery/dev-fixture-album");
  });

  it("does not list a zone's gallery or testimonials page when it has nothing to show", () => {
    const list = paths({ flags, albums: [], testimonials: [] });
    expect(list.some((path) => path.endsWith("/gallery"))).toBe(false);
    expect(list.some((path) => path.endsWith("/testimonials"))).toBe(false);
  });

  it("leaves a fixture-only zone out entirely", () => {
    const list = paths({
      flags,
      albums: [album({ slug: "dev-fixture-album", fixture: true })],
      testimonials: [testimonial({ fixture: true })],
    });
    expect(list).not.toContain("/gallery");
    expect(list).not.toContain("/testimonials");
    expect(list).not.toContain("/weddings/gallery");
  });

  it("drops the gallery routes with ENABLE_GALLERY=false and the testimonials with ENABLE_TESTIMONIALS=false", () => {
    const off = paths({
      flags: { ...flags, ENABLE_GALLERY: false, ENABLE_TESTIMONIALS: false },
      albums,
      testimonials,
    });
    expect(off.some((path) => path.includes("/gallery"))).toBe(false);
    expect(off.some((path) => path.endsWith("/testimonials"))).toBe(false);
    const galleryOnly = paths({
      flags: { ...flags, ENABLE_TESTIMONIALS: false },
      albums,
      testimonials,
    });
    expect(galleryOnly).toContain("/weddings/gallery");
    expect(galleryOnly).not.toContain("/weddings/testimonials");
  });
});
