import { en } from "@/lib/utils";

export const blogContent = {
  seo: {
    title: "Blog",
    description:
      "Planning tips and ideas for milestone wedding ceremonies and family celebrations, from the Iraivi Events team.",
  },
  title: en("Blog"),
  intro: en("Planning notes and practical ideas from the Iraivi Events team."),
  emptyState: en("New articles are coming soon."),
  // Small UI labels not covered by the copy deck
  readingTime: en("min read"),
  by: en("By"),
  relatedHeading: en("Keep reading"),
  tocHeading: en("In this article"),
  endBand: {
    prefix: en("Ready to plan? Call"),
    middle: en("or"),
    linkLabel: en("send an enquiry"),
    suffix: en("."),
  },
  backLabel: en("Back to Blog"),
} as const;
