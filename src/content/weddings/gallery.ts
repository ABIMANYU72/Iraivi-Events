import type { LocalizedString } from "@/lib/utils";

export type WeddingsGalleryItem = {
  src: string;
  alt: LocalizedString;
  caption?: LocalizedString;
};

/** Add photos here (files in public/images/) and the gallery block on Our Works appears. */
export const weddingsGallery: WeddingsGalleryItem[] = [];
