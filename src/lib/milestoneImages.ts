import manifest from "@/content/milestone/image-manifest.json";

export type ManifestImage = { src: string; width: number; height: number };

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
