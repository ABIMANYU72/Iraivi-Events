export type MediaSlot = { src?: string; alt: string };

/**
 * Image slots. Put files in public/images/ and set `src` (for example "/images/hero.jpg").
 * While `src` is undefined, the slot renders an ornamental fallback.
 */
export const media = {
  hero: { src: undefined, alt: "Iraivi Events celebration" } as MediaSlot,
  about: { src: undefined, alt: "The Iraivi Events team" } as MediaSlot,
} satisfies Record<string, MediaSlot>;

/** Case study gallery images live in each case study file (`images`). */
export type MediaSlotName = keyof typeof media;
