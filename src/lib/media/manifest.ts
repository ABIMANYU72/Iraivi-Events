import raw from "@/content/gallery/manifest.json";
import type { MediaZone } from "./schemas";

/** An image the site can show: the public path, its size and a tiny base64 blur preview. */
export type MediaImage = { src: string; width: number; height: number; blur?: string };

export type ManifestPhoto = MediaImage & {
  /** File name inside the album folder */
  file: string;
  /** From the folder's captions.json, when there is one */
  caption?: string;
  alt?: string;
};

export type MediaManifest = {
  /** Keyed "<zone>/<slug>" */
  albums: Record<string, { folder: string; photos: ManifestPhoto[] }>;
  /** Keyed "<zone>/<file>" for the owner's covers and "_youtube/<id>.webp" for cached thumbnails */
  videoCovers: Record<string, MediaImage>;
  /** Keyed "<zone>/<file>" */
  testimonialPhotos: Record<string, MediaImage>;
};

export const albumKey = (zone: MediaZone, slug: string): string => `${zone}/${slug}`;

export const mediaManifest = raw as MediaManifest;
