import { afterEach, describe, expect, it, vi } from "vitest";
import {
  galleryHasItems,
  getGalleryGroups,
  getVisibleGalleryServices,
  isFileVisible,
  resolveServiceFile,
  type ServiceItem,
} from "@/lib/media/gallery";
import { GROUP_IDS, galleryHref, serviceAnchor } from "@/lib/media/links";
import type { MediaManifest } from "@/lib/media/manifest";
import type { GalleryServiceDef, GalleryServiceInput, MediaZone } from "@/lib/media/schemas";

const on = { SHOW_SAMPLE_CONTENT: true };
const off = { SHOW_SAMPLE_CONTENT: false };

const manifest: MediaManifest = {
  services: {
    "weddings/catering": {
      folder: "images/gallery/weddings/catering",
      photos: [
        { file: "1.webp", src: "/images/gallery/weddings/catering/1.webp", width: 8, height: 6 },
        {
          file: "2.webp",
          src: "/images/gallery/weddings/catering/2.webp",
          width: 8,
          height: 6,
          caption: "Buffet counter",
          alt: "The buffet counter",
        },
        { file: "10.webp", src: "/images/gallery/weddings/catering/10.webp", width: 8, height: 6 },
      ],
    },
    "weddings/venue-and-hall": {
      folder: "images/gallery/weddings/venue-and-hall",
      photos: [
        {
          file: "a.webp",
          src: "/images/gallery/weddings/venue-and-hall/a.webp",
          width: 8,
          height: 6,
        },
      ],
    },
  },
  images: { "/images/old/01.webp": { src: "/images/old/01.webp", width: 10, height: 10 } },
  videoCovers: { "weddings/clip.webp": { src: "/c/clip.webp", width: 16, height: 9 } },
  testimonialPhotos: {},
};

const defs: Record<MediaZone, GalleryServiceDef[]> = {
  milestone: [{ id: "dining", title: { en: "Dining" } }],
  weddings: [
    { id: "venue-and-hall", title: { en: "Venue and Hall" } },
    { id: "catering", title: { en: "Catering" }, summary: { en: "Meals for every guest." } },
    { id: "decoration-and-stage", title: { en: "Decoration and Stage" } },
  ],
};

const file = (patch: Partial<GalleryServiceInput> = {}): GalleryServiceInput => ({
  zone: "weddings",
  service: "catering",
  items: [],
  consentGiven: true,
  isSample: false,
  ...patch,
});

const catering = defs.weddings[1]!;

describe("resolveServiceFile()", () => {
  it("lists the folder photos by file name order, with captions.json or the service title", () => {
    const resolved = resolveServiceFile(catering, "weddings", file(), manifest);
    expect(resolved.items.map((i) => (i.kind === "photo" ? i.caption : ""))).toEqual([
      "Catering",
      "Buffet counter",
      "Catering",
    ]);
    const second = resolved.items[1];
    expect(second?.kind === "photo" && second.alt).toBe("The buffet counter");
    const first = resolved.items[0];
    expect(first?.kind === "photo" && first.alt).toBe("Catering");
  });

  it("puts the listed items first, in their order, and does not repeat a listed folder photo", () => {
    const resolved = resolveServiceFile(
      catering,
      "weddings",
      file({
        items: [
          { type: "photo", file: "10.webp", caption: { en: "Listed ten" } },
          {
            type: "photo",
            src: "/images/old/01.webp",
            caption: { en: "Old one" },
            level: "Premium",
          },
        ],
      }),
      manifest,
    );
    const photos = resolved.items.flatMap((i) => (i.kind === "photo" ? [i] : []));
    expect(photos.map((p) => p.caption)).toEqual([
      "Listed ten",
      "Old one",
      "Catering",
      "Buffet counter",
    ]);
    expect(photos[1]?.level).toBe("Premium");
    expect(photos.map((p) => p.image.src)).toEqual([
      "/images/gallery/weddings/catering/10.webp",
      "/images/old/01.webp",
      "/images/gallery/weddings/catering/1.webp",
      "/images/gallery/weddings/catering/2.webp",
    ]);
  });

  it("uses the caption as the alt text when no alt is given", () => {
    const resolved = resolveServiceFile(
      catering,
      "weddings",
      file({ items: [{ type: "photo", src: "/images/old/01.webp", caption: { en: "Old one" } }] }),
      manifest,
    );
    const first = resolved.items[0];
    expect(first?.kind === "photo" && first.alt).toBe("Old one");
  });

  it("skips a listed picture that is not in the manifest instead of showing it broken", () => {
    const resolved = resolveServiceFile(
      catering,
      "weddings",
      file({
        items: [
          { type: "photo", src: "/images/gone.webp", caption: { en: "Gone" } },
          { type: "photo", file: "missing.webp", caption: { en: "Missing" } },
        ],
      }),
      manifest,
    );
    expect(resolved.items).toHaveLength(3);
    expect(resolved.items.every((i) => i.kind === "photo" && i.caption !== "Gone")).toBe(true);
  });

  it("resolves a video with its own cover, a caption, and the title as the fallback caption", () => {
    const resolved = resolveServiceFile(
      catering,
      "weddings",
      file({
        items: [
          {
            type: "video",
            id: "clip",
            title: { en: "Clip" },
            youtube: "https://www.youtube.com/shorts/dQw4w9WgXcQ",
            cover: "clip.webp",
            duration: "0:45",
          },
          {
            type: "video",
            id: "two",
            title: { en: "Two" },
            youtube: "aaaaaaaaaaa",
            caption: { en: "Words" },
          },
        ],
      }),
      manifest,
    );
    const [one, two] = resolved.items as Extract<ServiceItem, { kind: "video" }>[];
    expect(one).toMatchObject({
      kind: "video",
      title: "Clip",
      caption: "Clip",
      video: { youtubeId: "dQw4w9WgXcQ", portrait: true, duration: "0:45", coverKind: "own" },
    });
    expect(one?.video.cover?.src).toBe("/c/clip.webp");
    expect(two?.caption).toBe("Words");
    expect(two?.video.portrait).toBe(false);
  });

  it("is the same with no file: nothing, and no consent", () => {
    const resolved = resolveServiceFile(catering, "weddings", undefined, manifest);
    expect(resolved.consentGiven).toBe(false);
  });

  it("throws a message that names the zone and service when the file is invalid", () => {
    expect(() =>
      resolveServiceFile(
        catering,
        "weddings",
        file({ items: [{ type: "photo", caption: { en: "x" } } as never] }),
        manifest,
      ),
    ).toThrow(/Gallery service weddings\/catering is not valid/);
  });
});

describe("visibility", () => {
  it("never shows a file without consent", () => {
    expect(isFileVisible({ consentGiven: false, sample: false }, on)).toBe(false);
    expect(
      getVisibleGalleryServices("weddings", {
        defs,
        manifest,
        inputs: [file({ consentGiven: false })],
        fixtures: {},
        flags: on,
      }),
    ).toEqual([]);
  });

  it("shows samples only while SHOW_SAMPLE_CONTENT is on, and marks their items", () => {
    const options = { defs, manifest, inputs: [file({ isSample: true })], fixtures: {} };
    expect(isFileVisible({ consentGiven: true, sample: true }, off)).toBe(false);
    expect(getVisibleGalleryServices("weddings", { ...options, flags: off })).toEqual([]);
    const shown = getVisibleGalleryServices("weddings", { ...options, flags: on });
    expect(shown[0]?.items.every((item) => item.sample)).toBe(true);
  });

  it("hides a service with no visible items and keeps the owner's order", () => {
    const services = getVisibleGalleryServices("weddings", {
      defs,
      manifest,
      inputs: [file(), file({ service: "venue-and-hall" })],
      fixtures: {},
      flags: on,
    });
    // "decoration-and-stage" has neither a file nor pictures; "venue-and-hall" comes first by the list
    expect(services.map((s) => s.id)).toEqual(["venue-and-hall", "catering"]);
    expect(services[1]?.summary?.en).toBe("Meals for every guest.");
  });

  it("follows the order of the list when the owner reorders it", () => {
    const reordered = { ...defs, weddings: [...defs.weddings].reverse() };
    const services = getVisibleGalleryServices("weddings", {
      defs: reordered,
      manifest,
      inputs: [file(), file({ service: "venue-and-hall" })],
      fixtures: {},
      flags: on,
    });
    expect(services.map((s) => s.id)).toEqual(["catering", "venue-and-hall"]);
  });

  it("keeps the zones apart", () => {
    const options = { defs, manifest, inputs: [file()], fixtures: {}, flags: on };
    expect(getVisibleGalleryServices("milestone", options)).toEqual([]);
    expect(galleryHasItems("milestone", options)).toBe(false);
    expect(galleryHasItems("weddings", options)).toBe(true);
    expect(galleryHasItems("all", options)).toBe(true);
  });
});

describe("dev fixtures", () => {
  const fixtureItem: ServiceItem = {
    kind: "photo",
    key: "p:fx",
    image: { src: "/dev-fixtures/photo-1-10x10.svg", width: 10, height: 10 },
    alt: "DEV FIXTURE",
    caption: "DEV FIXTURE caption",
    sample: false,
    fixture: true,
  };

  it("adds fixture items after the real ones, even to a service with no file", () => {
    const services = getVisibleGalleryServices("weddings", {
      defs,
      manifest,
      inputs: [],
      fixtures: { "weddings/decoration-and-stage": [fixtureItem] },
      flags: on,
    });
    expect(services.map((s) => s.id)).toEqual(["decoration-and-stage"]);
    expect(services[0]?.items).toEqual([fixtureItem]);
  });

  it("leaves them out when asked (the sitemap and indexing)", () => {
    const options = {
      defs,
      manifest,
      inputs: [],
      fixtures: { "weddings/decoration-and-stage": [fixtureItem] },
      flags: on,
    };
    expect(galleryHasItems("weddings", options)).toBe(true);
    expect(galleryHasItems("weddings", { ...options, excludeFixtures: true })).toBe(false);
  });

  it("loads them only in development with the flag on, and never in production", async () => {
    const mockLoader = () => {
      vi.resetModules();
      vi.doMock("@/lib/media/fixtures", async (original) => {
        const real = await original<typeof import("@/lib/media/fixtures")>();
        return {
          ...real,
          loadFixtureGalleryItems: () => ({ "weddings/decoration-and-stage": [fixtureItem] }),
        };
      });
    };
    mockLoader();
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("SHOW_DEV_FIXTURES", "true");
    const dev = await import("@/lib/media/gallery");
    expect(dev.getVisibleGalleryServices("weddings").map((s) => s.id)).toEqual([
      "decoration-and-stage",
    ]);

    mockLoader();
    vi.stubEnv("SHOW_DEV_FIXTURES", "false");
    const flagOff = await import("@/lib/media/gallery");
    expect(flagOff.getVisibleGalleryServices("weddings")).toEqual([]);

    mockLoader();
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("SHOW_DEV_FIXTURES", "true");
    const production = await import("@/lib/media/gallery");
    expect(production.getVisibleGalleryServices("weddings")).toEqual([]);
    expect(
      production
        .getVisibleGalleryServices("milestone")
        .some((s) => s.items.some((item) => item.fixture)),
    ).toBe(false);
    vi.doUnmock("@/lib/media/fixtures");
  });

  afterEach(() => vi.unstubAllEnvs());
});

describe("Zone 1 groups", () => {
  it("are the two zones' own services, exactly as each zone's Gallery lists them", () => {
    const options = {
      defs,
      manifest,
      inputs: [file(), file({ service: "venue-and-hall" })],
      fixtures: {},
      flags: on,
    };
    const groups = getGalleryGroups(options);
    expect(groups.map((g) => g.zone)).toEqual(["milestone", "weddings"]);
    expect(groups[0]?.services).toEqual(getVisibleGalleryServices("milestone", options));
    expect(groups[1]?.services).toEqual(getVisibleGalleryServices("weddings", options));
  });

  it("keeps an empty group, so the page can say it is being added", () => {
    const groups = getGalleryGroups({ defs, manifest, inputs: [file()], fixtures: {}, flags: on });
    expect(groups[0]?.services).toEqual([]);
    expect(groups[1]?.services.length).toBeGreaterThan(0);
  });
});

describe("links and anchors", () => {
  it("builds the gallery address of each zone, with no album pages", () => {
    expect(galleryHref("main")).toBe("/gallery");
    expect(galleryHref("milestone")).toBe("/60th-wedding-thirukkadaiyur/gallery");
    expect(galleryHref("weddings")).toBe("/weddings/gallery");
  });

  it("uses the plain service id on a zone's page and adds the zone on Zone 1", () => {
    expect(serviceAnchor("dining", "milestone", false)).toBe("dining");
    expect(serviceAnchor("dining", "milestone", true)).toBe("dining-milestone");
    expect(serviceAnchor("catering", "weddings", true)).toBe("catering-weddings");
    expect(GROUP_IDS).toEqual({ milestone: "milestone-weddings", weddings: "weddings" });
  });
});

describe("the real Zone 2 content", () => {
  const services = getVisibleGalleryServices("milestone", {
    fixtures: {},
    flags: on,
  });
  const captions = (id: string) =>
    (services.find((s) => s.id === id)?.items ?? []).map((i) => i.caption);

  it("lists the services in the owner's order and hides Dining (no pictures yet)", () => {
    expect(services.map((s) => s.id)).toEqual([
      "hall-and-decoration",
      "pooja-and-rituals",
      "procession-and-temple",
      "stay-and-rooms",
      "music-and-portraits",
    ]);
  });

  it("maps every photo that exists by its live-site caption", () => {
    expect(captions("hall-and-decoration")).toEqual([
      "Altar Decoration",
      "Function Hall",
      "Seating Arrangement",
      "Welcome Decoration",
      "Lighted Entrance Path",
      "Grand Mandapam Setup",
      "Seating Area",
      "Decorated Function Hall",
      "Setup Area",
    ]);
    expect(captions("pooja-and-rituals")).toEqual([
      "Pooja Arrangement",
      "Prasadam Setup",
      "Ritual Ceremony",
      "Main Function",
      "Blessed Couple",
      "Temple Pooja Arrangement",
      "Special Pooja Items",
      "Homam Ceremony",
      "Abhishekam Ceremony",
      "Family Ritual Participation",
    ]);
    expect(captions("procession-and-temple")).toEqual([
      "Temple Gathering",
      "Elephant Blessing",
      "Temple Procession",
      "Family Procession Ceremony",
      "Family Procession",
      "Group Blessings",
    ]);
    expect(captions("stay-and-rooms")).toEqual([
      "Guest Room",
      "Clean Washroom",
      "Twin Bed Room",
      "Premium Guest Room",
      "Clean Washroom Facility",
      "Twin Bed Room",
    ]);
    expect(captions("music-and-portraits")).toEqual([
      "Traditional Music Program",
      "Family Group Photo",
      "Couple Portrait",
      "Family Portrait",
    ]);
  });

  it("keeps the Basic and Premium level of each photo and uses the existing image paths", () => {
    const items = services.flatMap((s) => s.items);
    expect(items).toHaveLength(35);
    const levels = items.flatMap((i) => (i.kind === "photo" ? [i.level] : []));
    expect(levels.filter((level) => level === "Basic")).toHaveLength(15);
    expect(levels.filter((level) => level === "Premium")).toHaveLength(20);
    for (const item of items) {
      expect(item.kind === "photo" && item.image.src).toMatch(
        /^\/images\/milestone\/gallery\/(basic|premium)\/\d\d\.webp$/,
      );
    }
  });

  it("has no Zone 3 content yet, so none is invented", () => {
    expect(getVisibleGalleryServices("weddings", { fixtures: {}, flags: on })).toEqual([]);
  });
});
