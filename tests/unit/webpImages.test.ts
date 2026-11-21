import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { celebrationImages } from "@/content/milestone/celebration-images.generated";
import { gallery } from "@/content/milestone/gallery";
import { galleryServiceInputs } from "@/content/gallery/services.generated";

const publicPath = (src: string) => path.join(process.cwd(), "public", src);

describe("the Celebrations and Gallery pages use .webp pictures only", () => {
  it("every Celebrations photo is a .webp file that exists", () => {
    const sources = Object.values(celebrationImages).flatMap((entry) => [
      entry.couple.src,
      ...entry.slides.map((slide) => slide.src),
    ]);
    expect(sources.length).toBeGreaterThan(40);
    for (const src of sources) {
      expect(src).toMatch(/\.webp$/);
      expect(existsSync(publicPath(src))).toBe(true);
    }
  });

  it("every Gallery photo is a .webp file", () => {
    const listed = galleryServiceInputs
      .flatMap((service) => service.items ?? [])
      .flatMap((item) => (item.type === "photo" ? [item.src ?? item.file ?? ""] : []));
    expect(listed.length).toBeGreaterThan(0);
    for (const src of listed) expect(src).toMatch(/\.webp$/);
    for (const entry of gallery) expect(entry.file).toMatch(/\.webp$/);
  });
});
