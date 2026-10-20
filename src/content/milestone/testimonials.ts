import { en, type LocalizedString } from "@/lib/utils";

export type MilestoneTestimonial = {
  id: string;
  quote: LocalizedString;
  author: LocalizedString;
  /** Key in image-manifest.json */
  photo: string;
  /** Already public on the live site */
  consentGiven: boolean;
};

export const milestoneTestimonials: MilestoneTestimonial[] = [
  {
    id: "govidharajulu",
    quote: en(
      "The team arranged our Sadabishekam beautifully. Every detail was handled with respect and care, making our celebration truly special.",
    ),
    author: en("Mr. & Mrs. Govidharajulu"),
    photo: "test1.webp",
    consentGiven: true,
  },
  {
    id: "velayutham",
    quote: en(
      "Our family was deeply grateful to have such a heartfelt and well-organized function for our 80th. Everything was done with full tradition and reverence.",
    ),
    author: en("Mr. Velayutham & Mrs. Vanaja"),
    photo: "test2.webp",
    consentGiven: true,
  },
  {
    id: "subramaniam",
    quote: en(
      "The arrangements were seamless and deeply respectful of our traditions. Our elders felt truly honored.",
    ),
    author: en("Mr. Subramaniam & Mrs. Shankari"),
    photo: "test3.webp",
    consentGiven: true,
  },
  {
    id: "meghanathan",
    quote: en(
      "From rituals to hospitality, everything was managed beautifully. We could simply relax and enjoy the day.",
    ),
    author: en("Mr. Meghanathan & Mrs. Banumathi"),
    photo: "test4.webp",
    consentGiven: true,
  },
];

export const testimonialsCopy = {
  heading: en("Client Testimonials"),
  subheading: en("Trusted experiences shared by families we've served"),
  worksHeading: en("Families' experiences"),
  photoAlt: en("Photo of the family named in the testimonial"),
} as const;

/** Only testimonials with client consent are ever shown. */
export function getConsentedTestimonials(
  list: MilestoneTestimonial[] = milestoneTestimonials,
): MilestoneTestimonial[] {
  return list.filter((item) => item.consentGiven);
}
