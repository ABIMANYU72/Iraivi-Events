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
  values: {
    heading: en("What we stand for"),
    items: [
      {
        title: en("Respect"),
        text: en("For the couple being honoured and for your family's customs."),
      },
      {
        title: en("Comfort"),
        text: en("For elders and guests, from seating to meals."),
      },
      {
        title: en("Clarity"),
        text: en("You know the plan and the cost before you decide."),
      },
      {
        title: en("Presence"),
        text: en("We are with you through the ceremony."),
      },
    ],
  },
  cta: {
    heading: en("Let us talk about your ceremony"),
    text: en("Call or message us to start planning."),
    source: "milestone-about",
  },
} as const;
