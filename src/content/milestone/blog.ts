import { en } from "@/lib/utils";

export const milestoneBlog = {
  seo: {
    title: "Blog: Planning 60th, 70th & 80th Wedding Ceremonies",
    description:
      "Practical guides for families planning Shashtiapthapoorthi, Bheema Ratha Shanthi and Sadabishekam ceremonies at Thirukkadaiyur.",
  },
  title: en("Blog"),
  intro: en("Practical guides for families planning a milestone wedding ceremony."),
  emptyState: en("New articles are coming soon."),
  /** Closing call to action on every post, linking to this zone's enquiry form */
  cta: {
    prefix: en("Ready to plan? Call"),
    middle: en("or"),
    linkLabel: en("share your details"),
    suffix: en("and we will send a personalised plan."),
  },
} as const;
