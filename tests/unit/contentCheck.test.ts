// @vitest-environment node
import { describe, expect, it } from "vitest";
import { checkContent, type CheckInput } from "../../scripts/content-check";
import type { GalleryServiceInput, TestimonialInput } from "@/lib/media/schemas";

const service = (patch: Partial<GalleryServiceInput> = {}): GalleryServiceInput => ({
  zone: "weddings",
  service: "catering",
  items: [],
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
    serviceDefs: {
      milestone: [{ id: "dining", title: { en: "Dining" } }],
      weddings: [
        { id: "catering", title: { en: "Catering" } },
        { id: "venue-and-hall", title: { en: "Venue and Hall" } },
      ],
    },
    services: [],
    testimonials: [],
    caseStudies: [{ slug: "sample-family-wedding", zone: "weddings" }],
    fileExists: () => true,
    listFolders: () => [],
    listPictures: () => [],
    hasCachedCover: () => true,
    ...patch,
  };
}

/** Each value goes in the file its zone and service name. */
const withServices = (...values: GalleryServiceInput[]) =>
  input({
    services: values.map((value) => ({
      file: `src/content/gallery/${value.zone}/${value.service}.ts`,
      value,
    })),
  });
const withTestimonials = (...values: TestimonialInput[]) =>
  input({
    testimonials: values.map((value, i) => ({ file: `src/content/testimonials/t${i}.ts`, value })),
  });

describe("checkContent() errors", () => {
  it("passes valid content with no messages", () => {
    const result = checkContent({
      ...withServices(service()),
      testimonials: [{ file: "t.ts", value: testimonial() }],
    });
    expect(result).toEqual({ errors: [], warnings: [] });
  });

  it("fails on a second file for the same service, naming the file", () => {
    const result = checkContent(
      input({
        services: [
          { file: "src/content/gallery/weddings/catering.ts", value: service() },
          { file: "src/content/gallery/weddings/catering-2.ts", value: service() },
        ],
      }),
    );
    expect(result.errors).toContain(
      'src/content/gallery/weddings/catering-2.ts: a second file for service "catering" in weddings',
    );
  });

  it("allows the same service id in two zones", () => {
    const result = checkContent({
      ...withServices(service({ zone: "milestone" }), service({ zone: "weddings" })),
      serviceDefs: {
        milestone: [{ id: "catering", title: { en: "Catering" } }],
        weddings: [{ id: "catering", title: { en: "Catering" } }],
      },
    });
    expect(result.errors).toEqual([]);
  });

  it("fails on a duplicate service id in the owner's list", () => {
    const result = checkContent(
      input({
        serviceDefs: {
          milestone: [],
          weddings: [
            { id: "catering", title: { en: "Catering" } },
            { id: "catering", title: { en: "Catering again" } },
          ],
        },
      }),
    );
    expect(result.errors).toEqual([
      'src/content/gallery/services.ts (weddings): duplicate service id "catering"',
    ]);
  });

  it("fails on a service in the list with a bad id or an empty title", () => {
    const result = checkContent(
      input({
        serviceDefs: {
          milestone: [{ id: "Bad Id", title: { en: "Dining" } }],
          weddings: [{ id: "catering", title: { en: "" } }],
        },
      }),
    );
    expect(result.errors).toHaveLength(2);
    expect(result.errors[0]).toContain("services.ts (milestone)");
  });

  it("fails on a file for a service that is not in the list", () => {
    const result = checkContent(withServices(service({ service: "fireworks" })));
    expect(result.errors).toEqual([
      'src/content/gallery/weddings/fireworks.ts: service "fireworks" is not in the weddings list in src/content/gallery/services.ts',
    ]);
  });

  it("fails on a file filed under the wrong zone or name", () => {
    const result = checkContent(
      input({
        services: [{ file: "src/content/gallery/milestone/catering.ts", value: service() }],
      }),
    );
    expect(result.errors).toEqual([
      "src/content/gallery/milestone/catering.ts: this file should be named src/content/gallery/weddings/catering.ts",
    ]);
  });

  it("fails when consentGiven is missing", () => {
    const { consentGiven: _consent, ...rest } = service();
    void _consent;
    const result = checkContent(withServices(rest as GalleryServiceInput));
    expect(result.errors).toHaveLength(1);
    expect(result.errors[0]).toContain("consentGiven");
    expect(result.errors[0]).toContain("src/content/gallery/weddings/catering.ts");
  });

  it("fails on a duplicate testimonial id", () => {
    const result = checkContent(withTestimonials(testimonial(), testimonial()));
    expect(result.errors).toEqual([
      'src/content/testimonials/t1.ts: duplicate testimonial id "the-family"',
    ]);
  });

  it("fails on a YouTube value that cannot be parsed", () => {
    const result = checkContent(
      withServices(
        service({
          items: [{ type: "video", id: "v", title: { en: "V" }, youtube: "https://vimeo.com/1" }],
        }),
      ),
    );
    expect(result.errors).toHaveLength(1);
    expect(result.errors[0]).toContain("not a YouTube link");
  });

  it("fails on a photo that names neither a file nor a path, or both", () => {
    const neither = checkContent(
      withServices(service({ items: [{ type: "photo", caption: { en: "x" } } as never] })),
    );
    expect(neither.errors[0]).toContain('exactly one of "file" and "src"');
  });

  it("fails on a testimonial workSlug that matches no case study in the same zone", () => {
    const missing = checkContent(withTestimonials(testimonial({ workSlug: "no-such-work" })));
    expect(missing.errors[0]).toContain('workSlug "no-such-work" does not match any case study');
    const wrongZone = checkContent(
      withTestimonials(testimonial({ zone: "milestone", workSlug: "sample-family-wedding" })),
    );
    expect(wrongZone.errors).toHaveLength(1);
  });

  it("does not fail on a workSlug whose case study exists (even if it is hidden elsewhere)", () => {
    expect(
      checkContent(withTestimonials(testimonial({ workSlug: "sample-family-wedding" }))).errors,
    ).toEqual([]);
  });

  it("fails on a photo, linked picture or testimonial photo that is not on disk", () => {
    const missing = input({
      ...withServices(
        service({
          items: [
            { type: "photo", file: "07.webp", caption: { en: "In the folder" } },
            { type: "photo", src: "/images/old/01.webp", caption: { en: "Elsewhere" } },
          ],
        }),
      ),
      testimonials: [{ file: "t.ts", value: testimonial({ photo: "family.webp" }) }],
      fileExists: () => false,
    });
    expect(checkContent(missing).errors).toEqual([
      'src/content/gallery/weddings/catering.ts: photo file "07.webp" is not in public/images/gallery/weddings/catering/',
      'src/content/gallery/weddings/catering.ts: photo "/images/old/01.webp" is not in public/',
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
  const video = { type: "video" as const, id: "v", title: { en: "V" }, youtube: "dQw4w9WgXcQ" };

  it("warns, without failing, about a picture folder that is not a listed service", () => {
    const result = checkContent(
      input({
        ...withServices(service()),
        listFolders: (p) => (p === "images/gallery/weddings" ? ["catering", "forgotten"] : []),
      }),
    );
    expect(result.errors).toEqual([]);
    expect(result.warnings).toEqual([
      "public/images/gallery/weddings/forgotten/ is not a service in src/content/gallery/services.ts (weddings); its pictures are not shown",
    ]);
  });

  it("warns about a service folder with pictures but no gallery file", () => {
    const result = checkContent(
      input({
        listPictures: (p) => (p === "images/gallery/weddings/venue-and-hall" ? ["1.webp"] : []),
      }),
    );
    expect(result.errors).toEqual([]);
    expect(result.warnings).toEqual([
      "public/images/gallery/weddings/venue-and-hall/ has pictures but there is no src/content/gallery/weddings/venue-and-hall.ts, so nothing shows (see src/content/gallery/_template.ts)",
    ]);
  });

  it("warns when a file has consentGiven false but its folder has pictures", () => {
    const result = checkContent(
      input({
        ...withServices(service({ consentGiven: false })),
        listPictures: (p) => (p === "images/gallery/weddings/catering" ? ["1.webp", "2.webp"] : []),
      }),
    );
    expect(result.warnings[0]).toContain("consentGiven false, so its 2 picture(s) are not shown");
  });

  it("does not warn about a service with no folder and no file yet", () => {
    expect(checkContent(input()).warnings).toEqual([]);
  });

  it("warns about a video cover that is named but missing", () => {
    const result = checkContent(
      input({
        ...withServices(service({ items: [{ ...video, cover: "gone.webp" }] })),
        fileExists: (p) => !p.includes("video-covers"),
      }),
    );
    expect(result.errors).toEqual([]);
    expect(result.warnings.some((w) => w.includes('names cover "gone.webp"'))).toBe(true);
  });

  it("warns about a video with no resolvable cover and suggests media:covers", () => {
    const result = checkContent(
      input({ ...withServices(service({ items: [video] })), hasCachedCover: () => false }),
    );
    expect(result.errors).toEqual([]);
    expect(result.warnings[0]).toContain("npm run media:covers");
  });

  it("does not warn when the cover is cached or the own cover exists", () => {
    expect(checkContent(withServices(service({ items: [video] }))).warnings).toEqual([]);
    expect(
      checkContent(
        input({
          ...withServices(service({ items: [{ ...video, cover: "own.webp" }] })),
          hasCachedCover: () => false,
        }),
      ).warnings,
    ).toEqual([]);
  });

  it("warns when a YouTube ID is used twice", () => {
    const result = checkContent(
      withServices(
        service({ items: [video] }),
        service({ service: "venue-and-hall", items: [video] }),
      ),
    );
    expect(result.errors).toEqual([]);
    expect(result.warnings.some((w) => w.includes("YouTube ID dQw4w9WgXcQ is also used"))).toBe(
      true,
    );
  });
});
