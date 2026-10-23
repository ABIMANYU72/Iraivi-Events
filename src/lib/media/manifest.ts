import raw from "@/content/gallery/manifest.json";
import type { MediaZone } from "./schemas";

/** An image the site can show: the public path, its size and a tiny base64 blur preview. */
export type MediaImage = { src: string; width: number; height: number; blur?: string };

export type ManifestPhoto = MediaImage & {
  /** File name inside the service folder */
  file: string;
  /** From the folder's captions.json, when there is one */
  caption?: string;
  alt?: string;
};

export type MediaManifest = {
  /** The photos found in each service folder, keyed "<zone>/<service-id>", in natural file order */
  services: Record<string, { folder: string; photos: ManifestPhoto[] }>;
  /** Pictures a gallery file points at by public path (`src`), keyed by that path */
  images: Record<string, MediaImage>;
  /** Keyed "<zone>/<file>" for the owner's covers and "_youtube/<id>.webp" for cached thumbnails */
  videoCovers: Record<string, MediaImage>;
  /** Keyed "<zone>/<file>" */
  testimonialPhotos: Record<string, MediaImage>;
};

export const serviceKey = (zone: MediaZone, serviceId: string): string => `${zone}/${serviceId}`;

export const mediaManifest = raw as MediaManifest;
