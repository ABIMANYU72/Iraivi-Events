import { en, type LocalizedString } from "@/lib/utils";

export type WeddingsTeamMember = {
  name: LocalizedString;
  role: LocalizedString;
  bio?: LocalizedString;
};

export const weddingsAbout = {
  seo: {
    title: "About Weddings by Iraivi Events",
    description:
      "Iraivi Events plans weddings in Mayiladuthurai and Thirukkadaiyur with warmth, respect for tradition and clear communication.",
  },
  title: en("About Weddings by Iraivi Events"),
  story: {
    heading: en("Our approach"),
    paragraphs: [
      en(
        "Iraivi Events is an event management company based in Mayiladuthurai, Tamil Nadu. We are known for milestone wedding ceremonies, and we bring the same care and attention to weddings.",
      ),
      en(
        "We listen to both families, respect their customs, and take care of the details so that everyone can be fully present on the day.",
      ),
    ],
  },
  values: {
    heading: en("What we stand for"),
    items: [
      {
        title: en("Warmth"),
        text: en("We treat every family's celebration as if it were our own."),
      },
      {
        title: en("Respect for tradition"),
        text: en("Your customs and your priest's guidance come first."),
      },
      {
        title: en("Clarity"),
        text: en("Plain communication and clear quotes, with no surprises later."),
      },
      {
        title: en("Reliability"),
        text: en("We confirm, follow up and coordinate, so you do not have to chase."),
      },
    ],
  },
  family: {
    heading: en("From our parents' ceremonies to your wedding"),
    text: en(
      "We are known for milestone wedding ceremonies. Families who trusted us with their parents' celebration are often the ones who ask us to plan the next one. We bring that same patience and care to every wedding.",
    ),
  },
  team: {
    heading: en("Our team"),
    /** Add entries here and the Team section appears automatically. */
    members: [] as WeddingsTeamMember[],
  },
  area: {
    heading: en("Where we work"),
    text: en(
      "We are based in Mayiladuthurai and serve families in and around Mayiladuthurai and Thirukkadaiyur. Planning from another city? Call or WhatsApp us and we will talk it through.",
    ),
  },
  cta: {
    heading: en("Let us talk about your wedding"),
    text: en("Call, WhatsApp or send your details."),
    source: "weddings-about",
  },
} as const;
