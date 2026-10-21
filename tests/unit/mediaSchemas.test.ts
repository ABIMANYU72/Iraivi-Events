import { describe, expect, it } from "vitest";
import {
  albumFolder,
  albumSchema,
  testimonialSchema,
  videoSchema,
  type AlbumInput,
  type TestimonialInput,
} from "@/lib/media/schemas";

const album: AlbumInput = {
  slug: "sample-album",
  zone: "milestone",
  title: { en: "Sample album" },
  eventType: { en: "80th wedding" },
  summary: { en: "A summary." },
  videos: [],
  consentGiven: true,
  isSample: false,
};

const testimonial: TestimonialInput = {
  id: "the-family",
  zone: "weddings",
  name: { en: "The family" },
  eventType: { en: "Wedding" },
  quote: { en: "A short quote." },
  consentGiven: true,
  isSample: false,
};

describe("albumSchema", () => {
  it("accepts a minimal album and defaults videos to an empty list", () => {
    const { videos: _videos, ...withoutVideos } = album;
    void _videos;
    const parsed = albumSchema.parse(withoutVideos);
    expect(parsed.videos).toEqual([]);
  });

  it("accepts every optional field", () => {
    const parsed = albumSchema.safeParse({
      ...album,
      date: "2026-03",
      workSlug: "sample-family-wedding",
      cover: "01.webp",
      folder: "images/elsewhere",
      captions: { "01.webp": { caption: { en: "Caption" }, alt: { en: "Alt" } } },
      videos: [
        {
          id: "v1",
          title: { en: "Video" },
          youtube: "https://youtu.be/dQw4w9WgXcQ",
          cover: "v1.webp",
          duration: "2:35",
        },
      ],
    });
    expect(parsed.success).toBe(true);
  });

  it.each([
    ["no consentGiven", { consentGiven: undefined }],
    ["no isSample", { isSample: undefined }],
    ["a string consentGiven", { consentGiven: "yes" }],
    ["a bad slug", { slug: "Not A Slug" }],
    ["a bad zone", { zone: "main" }],
    ["a bad date", { date: "2026-13" }],
    ["a date with a day", { date: "2026-03-01" }],
    ["a cover with a path", { cover: "folder/01.webp" }],
    ["a cover that is not an image", { cover: "01.txt" }],
    ["an empty title", { title: { en: "" } }],
    ["a title that is a plain string", { title: "Title" }],
  ])("rejects %s", (_label, patch) => {
    expect(albumSchema.safeParse({ ...album, ...patch }).success).toBe(false);
  });

  it("rejects a video whose YouTube value cannot be parsed", () => {
    const result = albumSchema.safeParse({
      ...album,
      videos: [{ id: "v1", title: { en: "Video" }, youtube: "https://vimeo.com/1" }],
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.message).toContain("YouTube");
    }
  });
});

describe("videoSchema", () => {
  const video = { id: "v", title: { en: "T" }, youtube: "dQw4w9WgXcQ" };
  it("accepts durations in m:ss and h:mm:ss", () => {
    for (const duration of ["0:45", "2:35", "12:05", "1:02:10"]) {
      expect(videoSchema.safeParse({ ...video, duration }).success).toBe(true);
    }
  });
  it("rejects other durations", () => {
    for (const duration of ["245", "2:5", "2:75", "two minutes", "1:2:3"]) {
      expect(videoSchema.safeParse({ ...video, duration }).success).toBe(false);
    }
  });
});

describe("testimonialSchema", () => {
  it("accepts a minimal testimonial", () => {
    expect(testimonialSchema.safeParse(testimonial).success).toBe(true);
  });

  it("accepts the optional fields", () => {
    const result = testimonialSchema.safeParse({
      ...testimonial,
      place: { en: "Town" },
      story: { en: "Longer story." },
      photo: "family.webp",
      workSlug: "sample-family-wedding",
      date: "2026-02",
      order: 2,
      video: { id: "v", title: { en: "T" }, youtube: "https://www.youtube.com/shorts/dQw4w9WgXcQ" },
    });
    expect(result.success).toBe(true);
  });

  it.each([
    ["no consentGiven", { consentGiven: undefined }],
    ["no quote", { quote: undefined }],
    ["no name", { name: undefined }],
    ["a bad id", { id: "The Family" }],
    ["a bad zone", { zone: "main" }],
    ["a non-integer order", { order: 1.5 }],
    ["a photo with a path", { photo: "a/b.webp" }],
  ])("rejects %s", (_label, patch) => {
    expect(testimonialSchema.safeParse({ ...testimonial, ...patch }).success).toBe(false);
  });
});

describe("albumFolder()", () => {
  it("defaults to images/gallery/<zone>/<slug>", () => {
    expect(albumFolder({ zone: "weddings", slug: "x" })).toBe("images/gallery/weddings/x");
  });
  it("uses the folder override, trimmed of slashes", () => {
    expect(
      albumFolder({ zone: "milestone", slug: "x", folder: "/images/milestone/gallery/basic/" }),
    ).toBe("images/milestone/gallery/basic");
  });
});
