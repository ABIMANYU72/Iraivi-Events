import { en } from "@/lib/utils";

export const ourWorks = {
  seo: {
    title: "Our Works",
    description:
      "A look at the milestone wedding ceremonies and weddings planned by Iraivi Events in Mayiladuthurai and Thirukkadaiyur.",
  },
  title: en("Our Works"),
  intro: en(
    "A look at the kind of celebrations we plan, from milestone wedding ceremonies to family weddings.",
  ),
  filterLabel: en("Filter by celebration type"),
  filters: {
    all: en("All"),
    milestone: en("Milestone Weddings"),
    weddings: en("Weddings"),
  },
  sampleBadge: en("Sample"),
  sampleNote: en(
    "These are sample entries that show how each celebration is presented. Real case studies are added as we publish them.",
  ),
  emptyState: en("Our recent work is being added. Call or WhatsApp us to see examples."),
  readStory: en("Read the story"),
  processNote: en(
    "Every celebration we show here began with a simple conversation. Yours can too.",
  ),
  detail: {
    eventType: en("Celebration"),
    occasionHeading: en("The occasion"),
    challengeHeading: en("What the family needed"),
    arrangementsHeading: en("What we arranged"),
    outcomeHeading: en("How it went"),
    galleryHeading: en("Gallery"),
    gallery: {
      open: en("View larger image"),
      close: en("Close"),
      previous: en("Previous image"),
      next: en("Next image"),
    },
    backLabel: en("Back to Our Works"),
    cta: {
      heading: en("Planning something similar?"),
      text: en("Tell us about your celebration and we will help you plan it."),
      source: "main-ourworks",
    },
  },
} as const;
