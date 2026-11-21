import type { Celebration } from "@/content/milestone/celebrations";
import { weddingCelebrationImages } from "@/content/weddings/celebration-images.generated";
import { en, type LocalizedString } from "@/lib/utils";

/**
 * The Weddings Celebrations page (/weddings/ourworks): one story per celebration we have planned.
 *
 * The couple's photo and the slideshow photos come from public/wedding_celebrations (run
 * `node scripts/build-celebration-images.mjs` after changing them). The wording is a first draft to
 * edit, and `couple` is a placeholder until the names arrive. The id doubles as the id of the
 * matching testimonial in src/content/testimonials (wedding-function-N).
 */
const COUPLE_PLACEHOLDER = en("Couple names to come");

/** A celebration plus the kind of event it was, shown on the home page card */
export type WeddingCelebration = Celebration & { eventType: LocalizedString };

export const weddingCelebrations: WeddingCelebration[] = [
  {
    id: "wedding-function-1",
    eventType: en("Wedding"),
    label: en("Function 1"),
    couple: COUPLE_PLACEHOLDER,
    summary: en("A wedding day in yellow silk, a purple-and-peach stage and a lot of laughter."),
    story: {
      contact: en(
        "The couple's families called us a few months before the date. They wanted the wedding, the reception stage and the photographs planned together by one team.",
      ),
      ceremony: en(
        "We looked after the garlands, the rituals and the reception stage, from the floral arch and the monogram backdrop to the seating for both families.",
      ),
      unique: en(
        "A custom monogram heart on the stage, surrounded by soft peach and lilac flowers, which the couple had sketched for us on their very first call.",
      ),
      ending: en(
        "The evening closed with garlands, a selfie with the family and a couple who could not stop smiling.",
      ),
    },
  },
  {
    id: "wedding-function-2",
    eventType: en("Engagement"),
    label: en("Function 2"),
    couple: COUPLE_PLACEHOLDER,
    summary: en("A peach-and-white engagement with candlelit portraits in the hall."),
    story: {
      contact: en(
        "The bride's father reached us through WhatsApp and asked for an engagement that felt elegant but still warm for both families.",
      ),
      ceremony: en(
        "The hall was dressed in soft peach drapes and fairy lights, with a flower arch for the exchange of rings and a quiet corner for the rituals.",
      ),
      unique: en(
        "A long walkway of white curtains and twinkling lights that gave the couple a private set of portraits before the guests arrived.",
      ),
      ending: en(
        "The families blessed the couple one after another, and the day ended with sweets and a promise to plan the wedding with us too.",
      ),
    },
  },
  {
    id: "wedding-function-3",
    eventType: en("Baby shower"),
    label: en("Function 3"),
    couple: COUPLE_PLACEHOLDER,
    summary: en("A baby shower with the whole family gathered around a golden backdrop."),
    story: {
      contact: en(
        "The couple's relatives booked us for the family's first baby shower and asked that everyone, from grandparents to cousins, be part of the day.",
      ),
      ceremony: en(
        "We arranged the traditional blessings, the bangles and the seating for the elders, with a gold carved backdrop for the family portraits.",
      ),
      unique: en(
        "A colourful corner of teal and violet walls for the mother-to-be's own portraits, planned with the photographer before the day.",
      ),
      ending: en(
        "Three generations stood together for the last photograph, and the mother-to-be said it was a day she would remember all her life.",
      ),
    },
  },
  {
    id: "wedding-function-4",
    eventType: en("Church wedding"),
    label: en("Function 4"),
    couple: COUPLE_PLACEHOLDER,
    summary: en("A church wedding in purple silk, from the veil to the blue-hour portraits."),
    story: {
      contact: en(
        "The groom's family got in touch after a friend's recommendation. They wanted a church ceremony with the flowers, the stage and the photography handled for them.",
      ),
      ceremony: en(
        "We worked with the church on the schedule, dressed the entrance and the reception stage in red and white flowers and looked after the guests through the day.",
      ),
      unique: en(
        "A last portrait session outside the church at dusk, in the blue hour, with the couple standing close under the dark sky.",
      ),
      ending: en(
        "The couple left the church to a shower of petals, and the families stayed on for dinner long after the last photograph.",
      ),
    },
  },
];

/** Photos of a celebration: the couple's portrait and the slideshow pictures */
export function getWeddingCelebrationImages(id: string) {
  return weddingCelebrationImages[id.replace(/^wedding-/, "")];
}

export const weddingCelebrationsPage = {
  seo: {
    title: "Celebrations: Weddings, Engagements and Receptions We Planned",
    description:
      "The stories behind the weddings, engagements and receptions planned by Iraivi Events in Mayiladuthurai and Thirukadaiyur: who reached out, what we planned and how the day ended.",
  },
  title: en("Celebrations"),
  intro: en(
    "Every wedding has its own story. Here are a few of the families we planned for, and how their day came together.",
  ),
  beats: {
    contact: en("How it began"),
    ceremony: en("The celebration"),
    unique: en("What made it special"),
    ending: en("How it ended"),
  },
  slideshowLabel: en("photos"),
  coupleAlt: en("the couple"),
  momentAlt: en("moment"),
  testimonialButton: en("View their testimonial"),
  readLabel: en("See their celebration"),
} as const;
