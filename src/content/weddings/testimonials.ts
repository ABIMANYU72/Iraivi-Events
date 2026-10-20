import type { LocalizedString } from "@/lib/utils";

export type WeddingsTestimonial = {
  quote: LocalizedString;
  author: LocalizedString;
  context?: LocalizedString;
  /** Only add entries the family has agreed to publish */
  consentGiven: boolean;
};

/** Empty on purpose: add real testimonials here and the section appears automatically. */
export const weddingsTestimonials: WeddingsTestimonial[] = [];

export function getConsentedWeddingsTestimonials(
  list: WeddingsTestimonial[] = weddingsTestimonials,
): WeddingsTestimonial[] {
  return list.filter((item) => item.consentGiven);
}
