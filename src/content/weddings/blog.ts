import { en } from "@/lib/utils";

export const weddingsBlog = {
  seo: {
    title: "Blog: Wedding Planning Guides",
    description: "Practical wedding planning guides from the Iraivi Events team in Mayiladuthurai.",
  },
  title: en("Blog"),
  intro: en("Practical guides for families planning a wedding."),
  emptyState: en("New articles are coming soon."),
  /** Closing call to action on every post, linking to this zone's enquiry form */
  cta: {
    prefix: en("Planning a wedding? Call"),
    middle: en("or"),
    linkLabel: en("send your details"),
    suffix: en("and we will help."),
  },
} as const;
