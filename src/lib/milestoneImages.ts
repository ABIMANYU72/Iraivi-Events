import manifest from "@/content/milestone/image-manifest.json";

/** `blur` is a tiny base64 preview used as the next/image placeholder */
export type ManifestImage = { src: string; width: number; height: number; blur?: string };

const entries = manifest as Record<string, ManifestImage>;

/** Dimensions come from the manifest written by `npm run assets:fetch-milestone`. */
export function getManifestImage(
  name: string,
  source: Record<string, ManifestImage> = entries,
): ManifestImage | undefined {
  return source[name];
}

export function hasManifestImage(name: string): boolean {
  return Boolean(entries[name]);
}

export type GalleryItem = { src: string; alt: string; caption: string };

/** Gallery entries whose image exists in the manifest; the rest are skipped, never broken. */
export function buildGalleryItems(
  items: Array<{ file: string; caption: string }>,
  altPrefix: string,
  source: Record<string, ManifestImage> = entries,
): GalleryItem[] {
  return items.flatMap((entry) => {
    const image = source[entry.file];
    return image
      ? [{ src: image.src, alt: `${altPrefix}: ${entry.caption}`, caption: entry.caption }]
      : [];
  });
}
