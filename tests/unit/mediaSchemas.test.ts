import { describe, expect, it } from "vitest";
import {
  galleryServiceDefSchema,
  galleryServiceSchema,
  serviceFolder,
  testimonialSchema,
  videoSchema,
  type GalleryServiceInput,
  type TestimonialInput,
} from "@/lib/media/schemas";

const service: GalleryServiceInput = {
  zone: "milestone",
  service: "hall-and-decoration",
  items: [],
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

describe("galleryServiceSchema", () => {
  it("accepts an empty service and defaults items to an empty list", () => {
    const { items: _items, ...withoutItems } = service;
    void _items;
    expect(galleryServiceSchema.parse(withoutItems).items).toEqual([]);
  });

  it("accepts photos by file or by path, and videos, with every optional field", () => {
    const parsed = galleryServiceSchema.safeParse({
      ...service,
      items: [
        { type: "photo", file: "01.webp", caption: { en: "One" }, alt: { en: "Alt" } },
        {
          type: "photo",
          src: "/images/milestone/gallery/basic/01.webp",
          caption: { en: "Two" },
          level: "Basic",
        },
        {
          type: "video",
          id: "v1",
          title: { en: "Video" },
          youtube: "https://youtu.be/dQw4w9WgXcQ",
          cover: "v1.webp",
          duration: "2:35",
          caption: { en: "A caption" },
        },
      ],
    });
    expect(parsed.success).toBe(true);
  });

  it.each([
    ["no consentGiven", { consentGiven: undefined }],
    ["no isSample", { isSample: undefined }],
    ["a string consentGiven", { consentGiven: "yes" }],
    ["a bad service id", { service: "Not A Slug" }],
    ["a bad zone", { zone: "main" }],
    ["an item of an unknown type", { items: [{ type: "audio", file: "a.webp" }] }],
    ["a photo with neither file nor src", { items: [{ type: "photo", caption: { en: "x" } }] }],
    [
      "a photo with both file and src",
      {
        items: [{ type: "photo", file: "a.webp", src: "/images/a.webp", caption: { en: "x" } }],
      },
    ],
    [
      "a photo file with a path",
      { items: [{ type: "photo", file: "a/b.webp", caption: { en: "x" } }] },
    ],
    [
      "a photo src that is not under /images",
      { items: [{ type: "photo", src: "/etc/a.webp", caption: { en: "x" } }] },
    ],
    [
      "a photo src that climbs out with ..",
      { items: [{ type: "photo", src: "/images/../a.webp", caption: { en: "x" } }] },
    ],
    ["a photo with no caption", { items: [{ type: "photo", file: "a.webp" }] }],
    [
      "a level that is not Basic or Premium",
      { items: [{ type: "photo", file: "a.webp", caption: { en: "x" }, level: "Gold" }] },
    ],
    ["a plain-string caption", { items: [{ type: "photo", file: "a.webp", caption: "x" }] }],
  ])("rejects %s", (_label, patch) => {
    expect(galleryServiceSchema.safeParse({ ...service, ...patch }).success).toBe(false);
  });

  it("rejects a video whose YouTube value cannot be parsed", () => {
    const result = galleryServiceSchema.safeParse({
      ...service,
      items: [{ type: "video", id: "v1", title: { en: "Video" }, youtube: "https://vimeo.com/1" }],
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(JSON.stringify(result.error.issues)).toContain("YouTube");
    }
  });
});

describe("galleryServiceDefSchema", () => {
  it("accepts an id and title, and an optional summary", () => {
    expect(
      galleryServiceDefSchema.safeParse({ id: "dining", title: { en: "Dining" } }).success,
    ).toBe(true);
    expect(
      galleryServiceDefSchema.safeParse({
        id: "dining",
        title: { en: "Dining" },
        summary: { en: "Meals." },
      }).success,
    ).toBe(true);
  });
  it("rejects a bad id and an empty title", () => {
    expect(
      galleryServiceDefSchema.safeParse({ id: "Dining Hall", title: { en: "x" } }).success,
    ).toBe(false);
    expect(galleryServiceDefSchema.safeParse({ id: "dining", title: { en: "" } }).success).toBe(
      false,
    );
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

describe("serviceFolder()", () => {
  it("is images/gallery/<zone>/<service-id>", () => {
    expect(serviceFolder({ zone: "weddings", service: "catering" })).toBe(
      "images/gallery/weddings/catering",
    );
  });
});
