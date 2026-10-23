import { describe, expect, it } from "vitest";
import { buildSitemap } from "@/lib/sitemap";
import type { MediaManifest } from "@/lib/media/manifest";
import type { GalleryServiceDef, GalleryServiceInput, MediaZone } from "@/lib/media/schemas";
import type { ResolvedTestimonial } from "@/lib/media/testimonials";

const flags = {
  ENABLE_BLOG: true,
  SHOW_SAMPLE_CONTENT: true,
  ENABLE_GALLERY: true,
  ENABLE_TESTIMONIALS: true,
};

const defs: Record<MediaZone, GalleryServiceDef[]> = {
  milestone: [{ id: "dining", title: { en: "Dining" } }],
  weddings: [{ id: "catering", title: { en: "Catering" } }],
};
const manifest: MediaManifest = {
  services: {
    "milestone/dining": {
      folder: "images/gallery/milestone/dining",
      photos: [
        { file: "1.webp", src: "/images/gallery/milestone/dining/1.webp", width: 4, height: 3 },
      ],
    },
    "weddings/catering": {
      folder: "images/gallery/weddings/catering",
      photos: [
        { file: "1.webp", src: "/images/gallery/weddings/catering/1.webp", width: 4, height: 3 },
      ],
    },
  },
  images: {},
  videoCovers: {},
  testimonialPhotos: {},
};
const file = (patch: Partial<GalleryServiceInput>): GalleryServiceInput => ({
  zone: "weddings",
  service: "catering",
  items: [],
  consentGiven: true,
  isSample: false,
  ...patch,
});
const gallery = (...inputs: GalleryServiceInput[]) => ({ defs, manifest, inputs });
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
  const both = gallery(file({}), file({ zone: "milestone", service: "dining" }));
  const testimonials = [
    testimonial({ id: "w" }),
    testimonial({ id: "m", zone: "milestone" }),
    testimonial({ id: "fx", fixture: true, zone: "weddings" }),
  ];

  it("lists only the three Gallery routes, and the testimonials pages", () => {
    const list = paths({ flags, gallery: both, testimonials });
    expect(list.filter((path) => path.includes("/gallery")).sort()).toEqual([
      "/60th-wedding-thirukkadaiyur/gallery",
      "/gallery",
      "/weddings/gallery",
    ]);
    expect(list).toEqual(
      expect.arrayContaining([
        "/testimonials",
        "/weddings/testimonials",
        "/60th-wedding-thirukkadaiyur/testimonials",
      ]),
    );
  });

  it("has no album pages: nothing under /gallery/<slug>", () => {
    const list = paths({ flags, gallery: both, testimonials });
    expect(list.some((path) => /\/gallery\/[^/]+/.test(path))).toBe(false);
  });

  it("never lists a gallery with no consent, or a hidden sample", () => {
    const noConsent = gallery(file({ consentGiven: false }));
    expect(paths({ flags, gallery: noConsent, testimonials: [] })).not.toContain(
      "/weddings/gallery",
    );
    const sample = gallery(file({ isSample: true }));
    expect(
      paths({ flags: { ...flags, SHOW_SAMPLE_CONTENT: false }, gallery: sample, testimonials: [] }),
    ).not.toContain("/weddings/gallery");
    expect(paths({ flags, gallery: sample, testimonials: [] })).toContain("/weddings/gallery");
  });

  it("lists a zone's gallery only when that zone has something to show", () => {
    const list = paths({ flags, gallery: gallery(file({})), testimonials: [] });
    expect(list).toContain("/weddings/gallery");
    expect(list).toContain("/gallery");
    expect(list).not.toContain("/60th-wedding-thirukkadaiyur/gallery");
    const none = paths({ flags, gallery: gallery(), testimonials: [] });
    expect(none.some((path) => path.endsWith("/gallery"))).toBe(false);
    expect(none.some((path) => path.endsWith("/testimonials"))).toBe(false);
  });

  it("leaves dev fixtures out entirely", () => {
    // No real content, only fixtures (as in development): nothing is listed
    const list = paths({
      flags,
      gallery: gallery(),
      testimonials: [testimonial({ fixture: true })],
    });
    expect(list).not.toContain("/gallery");
    expect(list).not.toContain("/weddings/gallery");
    expect(list).not.toContain("/testimonials");
  });

  it("drops the gallery routes with ENABLE_GALLERY=false and the testimonials with ENABLE_TESTIMONIALS=false", () => {
    const off = paths({
      flags: { ...flags, ENABLE_GALLERY: false, ENABLE_TESTIMONIALS: false },
      gallery: both,
      testimonials,
    });
    expect(off.some((path) => path.includes("/gallery"))).toBe(false);
    expect(off.some((path) => path.endsWith("/testimonials"))).toBe(false);
    const galleryOnly = paths({
      flags: { ...flags, ENABLE_TESTIMONIALS: false },
      gallery: both,
      testimonials,
    });
    expect(galleryOnly).toContain("/weddings/gallery");
    expect(galleryOnly).not.toContain("/weddings/testimonials");
  });
});
