import { en } from "@/lib/utils";

export const services = {
  seo: {
    title: "Our Services",
    description:
      "Milestone wedding ceremonies (60th, 70th, 80th) and weddings, planned by Iraivi Events in Mayiladuthurai and Thirukkadaiyur.",
  },
  title: en("Our Services"),
  intro: en(
    "Two ways we can help you celebrate. Choose the one that fits your occasion, and we will take it from there.",
  ),
  cards: [
    {
      title: en("Milestone Weddings (60th, 70th, 80th)"),
      text: en(
        "Ceremonies that honour a couple's long life together, arranged with dignity, comfort and respect for your family's traditions.",
      ),
      list: [
        en("Venue and seating arrangements"),
        en("Decoration and stage"),
        en("Catering coordination"),
        en("Photography and videography coordination"),
        en("Guest hospitality and welcome"),
        en("Coordination with your priest and family"),
      ],
      bestFor: en("Best for: families honouring parents or grandparents."),
      buttonLabel: en("Explore Milestone Weddings"),
      href: "/60th-wedding-thirukkadaiyur",
    },
    {
      title: en("Weddings"),
      text: en(
        "Complete wedding coordination for traditional and contemporary celebrations, so the families can enjoy every moment.",
      ),
      list: [
        en("Venue and hall arrangements"),
        en("Decoration and stage"),
        en("Catering coordination"),
        en("Photography and videography coordination"),
        en("Guest welcome and accommodation help"),
        en("On-the-day coordination"),
      ],
      bestFor: en("Best for: families planning an engagement, wedding or reception."),
      buttonLabel: en("Explore Weddings"),
      href: "/weddings",
    },
  ],
  compare: {
    heading: en("Which one is right for you?"),
    left: en(
      "Choose Milestone Weddings if you are planning a 60th, 70th or 80th ceremony, usually at Thirukkadaiyur.",
    ),
    right: en("Choose Weddings if you are planning an engagement, wedding or reception."),
    footer: en("Not sure? Call or WhatsApp us and we will guide you."),
  },
  cta: {
    heading: en("Not sure which one fits?"),
    text: en("Tell us about your occasion and we will guide you."),
    source: "main-services",
  },
} as const;
