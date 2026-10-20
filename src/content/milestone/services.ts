import { en } from "@/lib/utils";

export const milestoneServices = {
  seo: {
    title: "60th, 70th & 80th Wedding Ceremony Services",
    description:
      "Shashtiapthapoorthi, Bheema Ratha Shanthi and Sadabishekam ceremonies at Thirukkadaiyur, arranged by Iraivi Events. See the arrangement options.",
  },
  title: en("Our Services"),
  intro: en(
    "Flexible arrangements for Shashtiapthapoorthi, Bheema Ratha Shanthi and Sadabishekam ceremonies, based on guest count and preferences.",
  ),
  coversHeading: en("What your plan covers"),
  covers: [en("Venue options"), en("Rituals"), en("All arrangements")],
  planButton: en("Plan this ceremony"),
  arrangementHeading: en("Arrangement options"),
  gallery: {
    heading: en("What our arrangements look like"),
    text: en(
      "Our gallery shows the Basic and Premium services. Exact inclusions depend on the arrangement you choose and are confirmed in your plan.",
    ),
    cards: [
      {
        id: "basic",
        title: en("Basic service ceremonies"),
        text: en(
          "Pooja arrangement, prasadam setup, altar decoration, function hall and seating, family procession, guest rooms and traditional South Indian meals, as shown in our gallery.",
        ),
        linkLabel: en("See Basic photos"),
        path: "/ourworks?service=basic#gallery",
      },
      {
        id: "premium",
        title: en("Premium service ceremonies"),
        text: en(
          "Welcome decoration, lighted entrance path, grand mandapam setup, homam, abhishekam, traditional music program, family portraits and guest rooms, as shown in our gallery.",
        ),
        linkLabel: en("See Premium photos"),
        path: "/ourworks?service=premium#gallery",
      },
    ],
  },
  cta: {
    heading: en("Not sure which ceremony or arrangement fits?"),
    text: en("Call or message us with your date, guests and traditions, and we will guide you."),
    source: "milestone-services",
  },
} as const;
