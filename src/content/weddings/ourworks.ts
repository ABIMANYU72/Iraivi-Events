import { en } from "@/lib/utils";

export const weddingsWorks = {
  seo: {
    title: "Our Works",
    description:
      "A look at weddings, engagements and receptions planned by Iraivi Events in Mayiladuthurai and Thirukkadaiyur.",
  },
  title: en("Our Works"),
  intro: en(
    "A look at the kind of celebrations we plan, from engagements to weddings and receptions.",
  ),
  sampleNote: en(
    "These are sample entries that show how each celebration is presented. Real case studies are added as we publish them.",
  ),
  emptyState: en("Our recent work is being added. Call or WhatsApp us to see examples."),
  galleryHeading: en("Photo gallery"),
  expect: {
    heading: en("What you can expect from us"),
    items: [
      en("A clear plan"),
      en("A single coordinator"),
      en("Regular updates"),
      en("Calm on the day"),
    ],
  },
  cta: {
    heading: en("Planning a wedding?"),
    text: en("Tell us about your celebration and we will help you plan it."),
    source: "weddings-ourworks",
  },
} as const;
