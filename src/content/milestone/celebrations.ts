import { celebrationImages } from "@/content/milestone/celebration-images.generated";
import { en, type LocalizedString } from "@/lib/utils";

/**
 * The Celebrations page: one story per ceremony we have arranged.
 *
 * The couple's photo and the slideshow photos come from public/Milestone_wedding_celebrations
 * (run `node scripts/build-celebration-images.mjs` after changing them). The wording below is a
 * first draft to be edited.
 */
export type Celebration = {
  /** Also the id of the matching testimonial, so the button lands on the right card */
  id: string;
  label: LocalizedString;
  /** The couple's names, shown under their photo and as the card title */
  couple: LocalizedString;
  /** One line under the title */
  summary: LocalizedString;
  story: {
    contact: LocalizedString;
    ceremony: LocalizedString;
    unique: LocalizedString;
    ending: LocalizedString;
  };
};

export const celebrations: Celebration[] = [
  {
    id: "function-1",
    label: en("S.Ravi & R.Geetha"),
    couple: en("S.Ravi & R.Geetha"),
    summary: en(
      "A morning of temple rituals, a blessing from the temple cow and folded hands all round.",
    ),
    story: {
      contact: en(
        "Their son called us a few weeks before the date. The family wanted a simple, traditional ceremony close to the temple, with everyone together.",
      ),
      ceremony: en(
        "We arranged the pooja and homam, the garlands and the traditional gifts, and looked after the family through the morning and evening rituals.",
      ),
      unique: en(
        "A cow pooja at the temple before the main ritual, something the couple had always wished for and the whole family joined in.",
      ),
      ending: en(
        "The couple exchanged garlands as the family looked on, and went home happy with a day that felt just like they had imagined.",
      ),
    },
  },
  {
    id: "function-2",
    label: en("G.Chengalvarayan & V.G.Gnanamani"),
    couple: en("G.Chengalvarayan & V.G.Gnanamani"),
    summary: en("A joyful family reunion where the grandchildren stole the show."),
    story: {
      contact: en(
        "Their daughter got in touch on WhatsApp and shared the date, the guest count and her parents' wish for a warm, relaxed celebration.",
      ),
      ceremony: en(
        "The rituals took place in a hall dressed in a bright red floral backdrop, followed by blessings from relatives, one family at a time.",
      ),
      unique: en(
        "A golden sofa for the couple, so every grandchild could sit beside them for their own blessing and a kiss on the cheek.",
      ),
      ending: en(
        "The day closed with one big family photo and sweets for everyone, and the grandchildren would not leave the couple's side.",
      ),
    },
  },
  {
    id: "function-3",
    label: en("S.Selvakumar & S.Kavitha"),
    couple: en("S.Selvakumar & S.Kavitha"),
    summary: en("A temple-side celebration with three generations under the great gopuram."),
    story: {
      contact: en(
        "Their children found us through the enquiry form and asked for the ceremony, the stay and the meals to be taken care of from one place.",
      ),
      ceremony: en(
        "The pooja items and the deity decoration were set up beside the sanctum, followed by garlands, gifts from the children and a group photo in front of the temple tower.",
      ),
      unique: en(
        "A short walk out to the temple tower for an open-air family photo, then back to a pink and white portrait corner for the couple and their grandchildren.",
      ),
      ending: en(
        "The couple went home tired and happy, with a portrait of three generations standing together.",
      ),
    },
  },
  {
    id: "function-4",
    label: en("P.Dhamodharan & D.Latha"),
    couple: en("P.Dhamodharan & D.Latha"),
    summary: en("An evening of deepa, homam and a stage full of colour."),
    story: {
      contact: en(
        "A family friend recommended us. The couple called to ask whether we could handle both the rituals and the evening function so they would not have to worry.",
      ),
      ceremony: en(
        "The priest led the homam and pooja, the family joined in with their offerings, and the evening ended with blessings on a stage in green, red and gold.",
      ),
      unique: en(
        "Hanging flower strings and lamps over the stage, lit up in the evening, which the family said felt like a temple festival.",
      ),
      ending: en(
        "Relatives lined up on the stage for photos one after another, and the night closed with the whole family around the couple.",
      ),
    },
  },
  {
    id: "function-5",
    label: en("P.Baskar & B.Indira"),
    couple: en("P.Baskar & B.Indira"),
    summary: en("A quiet temple visit followed by bright family portraits."),
    story: {
      contact: en(
        "Their son booked a call with us and explained that his parents wanted something simple, without a big crowd, mostly with close family.",
      ),
      ceremony: en(
        "The family began at the temple with offerings and gifts, then returned to the hall for the blessing and a full set of portraits in a clean white setting.",
      ),
      unique: en(
        "Fresh flower petals scattered in the hall for the photos, and a separate portrait corner for the couple, their children and the grandchildren.",
      ),
      ending: en(
        "The family left with a whole album of portraits, and the couple said it was exactly the quiet celebration they had hoped for.",
      ),
    },
  },
];

/** Photos of a celebration: the couple's portrait and the slideshow pictures */
export function getCelebrationImages(id: string) {
  return celebrationImages[id];
}

export const celebrationsPage = {
  seo: {
    title: "Celebrations: Stories from Our Ceremonies, Thirukadaiyur",
    description:
      "The stories behind 60th, 70th and 80th wedding ceremonies arranged by Iraivi Events at Thirukadaiyur: who reached out, what we arranged and how the day ended.",
  },
  title: en("Celebrations"),
  intro: en(
    "Every ceremony has its own story. Here are a few of the families we arranged for, and how their day came together.",
  ),
  beats: {
    contact: en("How it began"),
    ceremony: en("The ceremony"),
    unique: en("What made it special"),
    ending: en("How it ended"),
  },
  slideshowLabel: en("photos"),
  coupleAlt: en("the couple"),
  momentAlt: en("moment"),
  testimonialButton: en("View their testimonial"),
  readLabel: en("See their celebration"),
} as const;
