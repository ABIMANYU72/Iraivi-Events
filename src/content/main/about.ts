import { en, type LocalizedString } from "@/lib/utils";

export type TeamMember = { name: LocalizedString; role: LocalizedString; bio?: LocalizedString };

export const about = {
  seo: {
    title: "About Us",
    description:
      "Iraivi Events is an event management company in Mayiladuthurai and Thirukkadaiyur, Tamil Nadu, specialising in milestone wedding ceremonies and weddings.",
  },
  title: en("About Iraivi Events"),
  story: {
    heading: en("Our story"),
    paragraphs: [
      en(
        "Iraivi Events is an event management company based in Mayiladuthurai and Thirukkadaiyur, Tamil Nadu. We began with a focus on milestone wedding ceremonies, the 60th and 80th celebrations that families hold to honour their elders.",
      ),
      en(
        "Today we also plan 70th celebrations and weddings. Whatever the occasion, we work the same way: listen to the family, respect their traditions, and take care of the details so everyone can be fully present.",
      ),
    ],
  },
  values: {
    heading: en("What we stand for"),
    items: [
      {
        title: en("Devotion and respect"),
        text: en("We treat every ceremony with the seriousness and warmth it deserves."),
      },
      {
        title: en("Care for elders"),
        text: en("Comfort, safety and dignity for senior guests come first in our planning."),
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
  team: {
    heading: en("Our team"),
    /** Add entries here and the Team section appears automatically. */
    members: [] as TeamMember[],
  },
  area: {
    heading: en("Where we work"),
    text: en(
      "We are based in Mayiladuthurai and Thirukkadaiyur and serve families in and around these places. Planning from another city? Call or WhatsApp us and we will talk it through.",
    ),
  },
  cta: {
    heading: en("Let us talk about your celebration"),
    text: en("Call, WhatsApp or send an enquiry."),
    source: "main-about",
  },
} as const;
