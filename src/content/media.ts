export type MediaSlot = { src?: string; alt: string };

/**
 * Image slots. Put files in public/images/ and set `src` (for example "/images/hero.jpg").
 * While `src` is undefined, the slot renders an ornamental fallback.
 */
export const media = {
  hero: { src: undefined, alt: "Iraivi Events celebration" } as MediaSlot,
  about: { src: undefined, alt: "The Iraivi Events team" } as MediaSlot,
  /** Zone 3 (Weddings). Undefined slots render the arch-shaped fallback frame. */
  weddings: {
    hero: { src: undefined, alt: "A wedding celebration planned by Iraivi Events" } as MediaSlot,
    about: { src: undefined, alt: "Weddings by Iraivi Events" } as MediaSlot,
    stage: {
      engagement: { src: undefined, alt: "An engagement function" } as MediaSlot,
      wedding: { src: undefined, alt: "A wedding ceremony" } as MediaSlot,
      reception: { src: undefined, alt: "A wedding reception" } as MediaSlot,
    },
  },
};

/** Case study gallery images live in each case study file (`images`). */
export type MediaSlotName = keyof typeof media;
