import { en } from "@/lib/utils";

export const ourWorks = {
  seo: {
    title: "Celebrations",
    description:
      "The stories behind the milestone wedding ceremonies and weddings planned by Iraivi Events in Mayiladuthurai and Thirukadaiyur.",
  },
  title: en("Celebrations"),
  intro: en(
    "Every celebration has its own story. Here are the families we have planned for, from milestone wedding ceremonies to weddings, and how their day came together.",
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
  emptyCallLabel: en("Call +91 99628 40408"),
  emptyWhatsappLabel: en("WhatsApp us"),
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
  },
} as const;
