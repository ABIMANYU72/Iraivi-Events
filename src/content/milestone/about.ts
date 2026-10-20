import { en } from "@/lib/utils";

export const milestoneAboutPage = {
  seo: {
    title: "About Iraivi Events",
    description:
      "Iraivi Events arranges Shashtiapthapoorthi, Bheema Ratha Shanthi and Sadabishekam ceremonies at Thirukkadaiyur, blending tradition with care.",
  },
  title: en("About Iraivi Events"),
  ceremonies: {
    heading: en("Our ceremonies"),
    text: en(
      "We arrange the 60th (Shashtiapthapoorthi), 70th (Bheema Ratha Shanthi) and 80th (Sadabishekam) wedding ceremonies, planned around your family's traditions.",
    ),
  },
  backBlock: {
    text: en("Looking for general event planning or weddings?"),
    linkLabel: en("Visit Iraivi Events"),
  },
  cta: {
    heading: en("Let us talk about your ceremony"),
    text: en("Call or message us to start planning."),
    source: "milestone-about",
  },
} as const;
