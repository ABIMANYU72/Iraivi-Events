// @vitest-environment node
import { describe, expect, it } from "vitest";
import { checkContent, type CheckInput } from "../../scripts/content-check";
import type { AlbumInput, TestimonialInput } from "@/lib/media/schemas";

const album = (patch: Partial<AlbumInput> = {}): AlbumInput => ({
  slug: "wedding-one",
  zone: "weddings",
  title: { en: "Wedding one" },
  eventType: { en: "Wedding" },
  summary: { en: "Summary" },
  videos: [],
  consentGiven: true,
  isSample: false,
  ...patch,
});

const testimonial = (patch: Partial<TestimonialInput> = {}): TestimonialInput => ({
  id: "the-family",
  zone: "weddings",
  name: { en: "The family" },
  eventType: { en: "Wedding" },
  quote: { en: "Quote" },
  consentGiven: true,
  isSample: false,
  ...patch,
});

function input(patch: Partial<CheckInput> = {}): CheckInput {
  return {
    albums: [],
    testimonials: [],
    caseStudies: [{ slug: "sample-family-wedding", zone: "weddings" }],
    fileExists: () => true,
    listFolders: () => [],
    hasCachedCover: () => true,
    ...patch,
  };
}

const withAlbums = (...values: AlbumInput[]) =>
  input({ albums: values.map((value, i) => ({ file: `src/content/gallery/a${i}.ts`, value })) });
const withTestimonials = (...values: TestimonialInput[]) =>
  input({
    testimonials: values.map((value, i) => ({ file: `src/content/testimonials/t${i}.ts`, value })),
  });

describe("checkContent() errors", () => {
  it("passes valid content with no messages", () => {
    const result = checkContent({
      ...withAlbums(album()),
      testimonials: [{ file: "t.ts", value: testimonial() }],
    });
    expect(result).toEqual({ errors: [], warnings: [] });
  });

  it("fails on a duplicate album slug in the same zone, naming the file", () => {
    const result = checkContent(withAlbums(album(), album()));
    expect(result.errors).toEqual([
      'src/content/gallery/a1.ts: duplicate album slug "wedding-one" in zone weddings',
    ]);
  });

  it("allows the same slug in two zones", () => {
    expect(checkContent(withAlbums(album(), album({ zone: "milestone" }))).errors).toEqual([]);
  });

  it("fails on a duplicate testimonial id", () => {
    const result = checkContent(
      withTestimonials(testimonial(), testimonial({ zone: "milestone" })),
    );
    expect(result.errors[0]).toContain('duplicate testimonial id "the-family"');
  });

  it("fails when consentGiven is missing", () => {
    const { consentGiven: _consent, ...without } = album();
    void _consent;
    const result = checkContent(withAlbums(without as AlbumInput));
    expect(result.errors[0]).toContain("src/content/gallery/a0.ts");
    expect(result.errors[0]).toContain("consentGiven");
    const t = testimonial();
    const { consentGiven: _c, ...noConsent } = t;
    void _c;
    expect(checkContent(withTestimonials(noConsent as TestimonialInput)).errors[0]).toContain(
      "consentGiven",
    );
  });

  it("fails on a YouTube value that cannot be parsed", () => {
    const result = checkContent(
      withAlbums(
        album({ videos: [{ id: "v", title: { en: "V" }, youtube: "https://vimeo.com/1" }] }),
      ),
    );
    expect(result.errors[0]).toContain("not a YouTube link");
  });

  it("fails on a workSlug that matches no case study in the same zone", () => {
    const missing = checkContent(withAlbums(album({ workSlug: "no-such-work" })));
    expect(missing.errors[0]).toContain('workSlug "no-such-work" does not match any case study');
    const wrongZone = checkContent(
      withAlbums(album({ zone: "milestone", workSlug: "sample-family-wedding" })),
    );
    expect(wrongZone.errors).toHaveLength(1);
    const forTestimonial = checkContent(withTestimonials(testimonial({ workSlug: "nope" })));
    expect(forTestimonial.errors[0]).toContain("does not match any case study");
  });

  it("does not fail on a workSlug whose case study exists (even if it is hidden elsewhere)", () => {
    expect(checkContent(withAlbums(album({ workSlug: "sample-family-wedding" }))).errors).toEqual(
      [],
    );
  });

  it("fails on a named cover, caption file or testimonial photo that is not on disk", () => {
    const missing = input({
      ...withAlbums(
        album({
          cover: "cover.webp",
          captions: { "07.webp": { caption: { en: "C" } } },
        }),
      ),
      testimonials: [{ file: "t.ts", value: testimonial({ photo: "family.webp" }) }],
      fileExists: () => false,
    });
    const result = checkContent(missing);
    expect(result.errors).toEqual([
      'src/content/gallery/a0.ts: cover file "cover.webp" is not in public/images/gallery/weddings/wedding-one/',
      'src/content/gallery/a0.ts: caption file "07.webp" is not in public/images/gallery/weddings/wedding-one/',
      't.ts: photo "family.webp" is not in public/images/testimonials/weddings/',
    ]);
  });

  it("fails in production when SHOW_DEV_FIXTURES is true, and only then", () => {
    expect(
      checkContent({ ...input(), production: true, fixturesFlag: "true" }).errors[0],
    ).toContain("SHOW_DEV_FIXTURES=true");
    expect(checkContent({ ...input(), production: true, fixturesFlag: "false" }).errors).toEqual(
      [],
    );
    expect(checkContent({ ...input(), production: false, fixturesFlag: "true" }).errors).toEqual(
      [],
    );
  });
});

describe("checkContent() warnings", () => {
  const video = { id: "v", title: { en: "V" }, youtube: "dQw4w9WgXcQ" };

  it("warns, without failing, about an album folder with no album file", () => {
    const result = checkContent(
      input({
        ...withAlbums(album()),
        listFolders: (p) => (p === "images/gallery/weddings" ? ["wedding-one", "forgotten"] : []),
      }),
    );
    expect(result.errors).toEqual([]);
    expect(result.warnings).toEqual([
      "public/images/gallery/weddings/forgotten/ has no album file; add src/content/gallery/forgotten.ts (see _template.ts)",
    ]);
  });

  it("warns about a video cover that is named but missing", () => {
    const result = checkContent(
      input({
        ...withAlbums(album({ videos: [{ ...video, cover: "gone.webp" }] })),
        fileExists: (p) => !p.includes("video-covers"),
      }),
    );
    expect(result.errors).toEqual([]);
    expect(result.warnings.some((w) => w.includes('names cover "gone.webp"'))).toBe(true);
  });

  it("warns about a video with no resolvable cover and suggests media:covers", () => {
    const result = checkContent(
      input({ ...withAlbums(album({ videos: [video] })), hasCachedCover: () => false }),
    );
    expect(result.errors).toEqual([]);
    expect(result.warnings[0]).toContain("npm run media:covers");
  });

  it("does not warn when the cover is cached or the own cover exists", () => {
    expect(checkContent(withAlbums(album({ videos: [video] }))).warnings).toEqual([]);
    expect(
      checkContent(
        input({
          ...withAlbums(album({ videos: [{ ...video, cover: "own.webp" }] })),
          hasCachedCover: () => false,
        }),
      ).warnings,
    ).toEqual([]);
  });

  it("warns when a YouTube ID is used twice", () => {
    const result = checkContent(
      withAlbums(album({ videos: [video] }), album({ slug: "wedding-two", videos: [video] })),
    );
    expect(result.errors).toEqual([]);
    expect(result.warnings.some((w) => w.includes("YouTube ID dQw4w9WgXcQ is also used"))).toBe(
      true,
    );
  });
});
