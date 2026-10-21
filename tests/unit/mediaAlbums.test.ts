import { afterEach, describe, expect, it, vi } from "vitest";
import {
  albumCounts,
  compareAlbums,
  countLabel,
  eventTypeOptions,
  filterAlbums,
  getAlbum,
  getAlbumForWork,
  getNeighbours,
  getVisibleAlbums,
  getVisibleWork,
  isAlbumVisible,
  parseGalleryQuery,
  resolveAlbum,
  resolveWork,
  slugifyEventType,
  type ResolvedAlbum,
} from "@/lib/media/albums";
import type { CaseStudy } from "@/content/case-studies/types";
import type { MediaManifest } from "@/lib/media/manifest";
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

function album(patch: Partial<ResolvedAlbum> = {}): ResolvedAlbum {
  return {
    slug: "a",
    zone: "weddings",
    title: { en: "Album A" },
    eventType: { en: "Wedding" },
    summary: { en: "S" },
    photos: [],
    videos: [],
    consentGiven: true,
    isSample: false,
    ...patch,
  };
}
const photo = (n: number) => ({
  file: `${n}.webp`,
  src: `/p/${n}.webp`,
  width: 10,
  height: 10,
  alt: `Photo ${n}`,
});
const video = (id: string) => ({
  id,
  title: { en: id },
  youtubeId: "dQw4w9WgXcQ",
  portrait: false,
  coverKind: "none" as const,
});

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

describe("album visibility", () => {
  it("never shows an album without consent", () => {
    expect(isAlbumVisible(album({ consentGiven: false }), on)).toBe(false);
    expect(getVisibleAlbums({ list: [album({ consentGiven: false })], flags: on })).toEqual([]);
  });

  it("shows samples only while SHOW_SAMPLE_CONTENT is on", () => {
    const sample = album({ isSample: true });
    expect(isAlbumVisible(sample, on)).toBe(true);
    expect(isAlbumVisible(sample, off)).toBe(false);
  });

  it("shows the real albums and no dev fixtures in production", async () => {
    vi.resetModules();
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("SHOW_DEV_FIXTURES", "true");
    const { getAllAlbums } = await import("@/lib/media/albums");
    const { getAllTestimonials } = await import("@/lib/media/testimonials");
    expect(getAllAlbums().some((a) => a.fixture)).toBe(false);
    expect(getAllTestimonials().some((t) => t.fixture)).toBe(false);
    expect(getAllAlbums().map((a) => a.slug)).toEqual(
      expect.arrayContaining(["basic-service-ceremonies", "premium-service-ceremonies"]),
    );
    vi.unstubAllEnvs();
  });

  it("loads the fixtures only in development with the flag on", async () => {
    const fake = {
      slug: "fx",
      zone: "weddings" as const,
      title: { en: "Fixture" },
      eventType: { en: "Wedding" },
      summary: { en: "S" },
      photos: [],
      videos: [],
      consentGiven: true,
      isSample: false,
      fixture: true,
    };
    vi.resetModules();
    vi.doMock("@/lib/media/fixtures", async (original) => {
      const real = await original<typeof import("@/lib/media/fixtures")>();
      return { ...real, loadFixtureAlbums: () => [fake], loadFixtureTestimonials: () => [] };
    });
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("SHOW_DEV_FIXTURES", "false");
    const off = await import("@/lib/media/albums");
    expect(off.getAllAlbums().some((a) => a.fixture)).toBe(false);
    vi.resetModules();
    vi.stubEnv("SHOW_DEV_FIXTURES", "true");
    const withFixtures = await import("@/lib/media/albums");
    expect(withFixtures.getAllAlbums().some((a) => a.fixture)).toBe(true);
    vi.unstubAllEnvs();
    vi.doUnmock("@/lib/media/fixtures");
  });

  it("fixturesEnabled() needs development and SHOW_DEV_FIXTURES=true", async () => {
    const { fixturesEnabled } = await import("@/lib/media/fixtures");
    expect(fixturesEnabled({ NODE_ENV: "development", SHOW_DEV_FIXTURES: "true" })).toBe(true);
    expect(fixturesEnabled({ NODE_ENV: "development", SHOW_DEV_FIXTURES: "false" })).toBe(false);
    expect(fixturesEnabled({ NODE_ENV: "development" })).toBe(false);
    expect(fixturesEnabled({ NODE_ENV: "production", SHOW_DEV_FIXTURES: "true" })).toBe(false);
    expect(fixturesEnabled({ NODE_ENV: "test", SHOW_DEV_FIXTURES: "true" })).toBe(true);
  });

  afterEach(() => vi.unstubAllEnvs());
});

describe("album order, zones and neighbours", () => {
  const albums = [
    album({ slug: "old", title: { en: "Old" }, date: "2025-01" }),
    album({ slug: "new-b", title: { en: "B new" }, date: "2026-05" }),
    album({ slug: "new-a", title: { en: "A new" }, date: "2026-05" }),
    album({ slug: "undated", title: { en: "Undated" } }),
    album({ slug: "other", zone: "milestone", title: { en: "Other zone" }, date: "2027-01" }),
  ];

  it("sorts newest first, then by title, with undated albums last", () => {
    const slugs = getVisibleAlbums({ list: albums, flags: on }).map((a) => a.slug);
    expect(slugs).toEqual(["other", "new-a", "new-b", "old", "undated"]);
    expect(
      [albums[0], albums[1]].sort((a, b) => compareAlbums(a!, b!)).map((a) => a!.slug),
    ).toEqual(["new-b", "old"]);
  });

  it("filters by zone", () => {
    expect(
      getVisibleAlbums({ list: albums, zone: "milestone", flags: on }).map((a) => a.slug),
    ).toEqual(["other"]);
    expect(getVisibleAlbums({ list: albums, zone: "weddings", flags: on })).toHaveLength(4);
  });

  it("finds an album by zone and slug, and not one from another zone", () => {
    expect(getAlbum("weddings", "old", { list: albums, flags: on })?.slug).toBe("old");
    expect(getAlbum("milestone", "old", { list: albums, flags: on })).toBeUndefined();
    expect(getAlbum("weddings", "nope", { list: albums, flags: on })).toBeUndefined();
  });

  it("gives the previous and next album within the zone only", () => {
    const options = { list: albums, flags: on };
    const middle = getAlbum("weddings", "new-b", options)!;
    expect(getNeighbours(middle, options)).toMatchObject({
      previous: { slug: "new-a" },
      next: { slug: "old" },
    });
    const first = getAlbum("weddings", "new-a", options)!;
    expect(getNeighbours(first, options).previous).toBeUndefined();
    const lonely = getAlbum("milestone", "other", options)!;
    expect(getNeighbours(lonely, options)).toEqual({ previous: undefined, next: undefined });
  });
});

describe("counters and labels", () => {
  it("counts photos and videos", () => {
    expect(albumCounts(album({ photos: [photo(1), photo(2)], videos: [video("v")] }))).toEqual({
      photos: 2,
      videos: 1,
    });
  });
  it("uses the singular for one", () => {
    expect(countLabel(1, "photo", "photos")).toBe("1 photo");
    expect(countLabel(0, "video", "videos")).toBe("0 videos");
    expect(countLabel(12, "photo", "photos")).toBe("12 photos");
  });
});

describe("gallery filters", () => {
  const albums = [
    album({ slug: "p", eventType: { en: "Wedding" }, photos: [photo(1)] }),
    album({ slug: "v", eventType: { en: "Engagement" }, videos: [video("v")] }),
    album({ slug: "both", eventType: { en: "Wedding" }, photos: [photo(1)], videos: [video("v")] }),
    album({
      slug: "m",
      zone: "milestone",
      eventType: { en: "60th, 70th & 80th wedding ceremony" },
      photos: [photo(1)],
    }),
  ];

  it("builds the event-type options from the data, once each", () => {
    expect(eventTypeOptions(albums)).toEqual([
      { slug: "wedding", label: "Wedding" },
      { slug: "engagement", label: "Engagement" },
      { slug: "60th-70th-and-80th-wedding-ceremony", label: "60th, 70th & 80th wedding ceremony" },
    ]);
    expect(slugifyEventType("80th wedding (Sadabishekam)")).toBe("80th-wedding-sadabishekam");
  });

  it("reads the query and ignores unknown values", () => {
    const events = ["wedding", "engagement"];
    expect(
      parseGalleryQuery({ type: "videos", event: "wedding", zone: "milestone" }, events),
    ).toEqual({
      type: "videos",
      event: "wedding",
      zone: "milestone",
    });
    expect(parseGalleryQuery({ type: "x", event: "nope", zone: "main" }, events)).toEqual({
      type: "all",
      event: "all",
      zone: "all",
    });
    expect(parseGalleryQuery({ type: ["photos", "videos"] }, events).type).toBe("photos");
  });

  it("filters by media type, event type and zone", () => {
    const slugs = (query: Partial<Parameters<typeof filterAlbums>[1]>) =>
      filterAlbums(albums, { type: "all", event: "all", zone: "all", ...query }).map((a) => a.slug);
    expect(slugs({})).toEqual(["p", "v", "both", "m"]);
    expect(slugs({ type: "photos" })).toEqual(["p", "both", "m"]);
    expect(slugs({ type: "videos" })).toEqual(["v", "both"]);
    expect(slugs({ event: "wedding" })).toEqual(["p", "both"]);
    expect(slugs({ zone: "milestone" })).toEqual(["m"]);
    expect(slugs({ type: "videos", event: "wedding" })).toEqual(["both"]);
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

  it("finds the album that belongs to a work", () => {
    const list = [album({ slug: "x", workSlug: "shown" }), album({ slug: "y" })];
    expect(getAlbumForWork("weddings", "shown", { list, flags: on })?.slug).toBe("x");
    expect(getAlbumForWork("weddings", "other", { list, flags: on })).toBeUndefined();
  });
});

describe("resolveAlbum()", () => {
  const manifest: MediaManifest = {
    albums: {
      "weddings/wedding-one": {
        folder: "images/gallery/weddings/wedding-one",
        photos: [
          {
            file: "1.webp",
            src: "/a/1.webp",
            width: 4,
            height: 3,
            caption: "From json",
            alt: "Alt from json",
          },
          { file: "2.webp", src: "/a/2.webp", width: 4, height: 3 },
          { file: "3.webp", src: "/a/3.webp", width: 4, height: 3 },
        ],
      },
    },
    videoCovers: { "_youtube/dQw4w9WgXcQ.webp": { src: "/c.webp", width: 1280, height: 720 } },
    testimonialPhotos: {},
  };
  const base = {
    slug: "wedding-one",
    zone: "weddings" as const,
    title: { en: "Wedding one" },
    eventType: { en: "Wedding" },
    summary: { en: "S" },
    consentGiven: true,
    isSample: false,
  };

  it("joins the manifest photos, with captions and the alt text fallback", () => {
    const resolved = resolveAlbum(
      { ...base, captions: { "2.webp": { caption: { en: "Inline caption" } } } },
      manifest,
    );
    expect(resolved.photos.map((p) => p.alt)).toEqual([
      "Alt from json",
      "Inline caption",
      "Wedding one, photo 3",
    ]);
    expect(resolved.photos[0]?.caption).toEqual({ en: "From json" });
    expect(resolved.photos[2]?.caption).toBeUndefined();
  });

  it("lets an inline caption win over captions.json", () => {
    const resolved = resolveAlbum(
      { ...base, captions: { "1.webp": { caption: { en: "Inline" }, alt: { en: "Inline alt" } } } },
      manifest,
    );
    expect(resolved.photos[0]).toMatchObject({ caption: { en: "Inline" }, alt: "Inline alt" });
  });

  it("uses the named cover, else the first photo, else a video cover", () => {
    expect(resolveAlbum({ ...base, cover: "3.webp" }, manifest).cover?.src).toBe("/a/3.webp");
    expect(resolveAlbum(base, manifest).cover?.src).toBe("/a/1.webp");
    const videoOnly = resolveAlbum(
      { ...base, slug: "clips", videos: [{ id: "v", title: { en: "V" }, youtube: "dQw4w9WgXcQ" }] },
      manifest,
    );
    expect(videoOnly.photos).toEqual([]);
    expect(videoOnly.cover?.src).toBe("/c.webp");
    expect(resolveAlbum({ ...base, slug: "empty" }, manifest).cover).toBeUndefined();
  });

  it("throws a message that names the album when the file is invalid", () => {
    expect(() => resolveAlbum({ ...base, slug: "Bad Slug" }, manifest)).toThrow(
      /weddings\/Bad Slug/,
    );
  });
});

describe("testimonials", () => {
  const manifest: MediaManifest = {
    albums: {},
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
