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
  customsLine: en(
    "Your family's customs and your priest's guidance shape the ceremony. We arrange around them.",
  ),
  planButton: en("Plan this ceremony"),
  care: {
    heading: en("We look after the whole ceremony"),
    items: [
      {
        title: en("Before"),
        text: en(
          "Planning with you, your priest and your guest list; venue and stay options; a clear plan and quote.",
        ),
      },
      {
        title: en("On the day"),
        text: en(
          "Coordinating the arrangements, welcoming guests and keeping the day calm for the couple and elders.",
        ),
      },
      {
        title: en("After"),
        text: en("Seeing guests off and making sure nothing is left for your family to manage."),
      },
    ],
  },
  stay: {
    heading: en("Stay and meals for your guests"),
    text: en(
      "Our gallery shows guest rooms, clean washrooms, a dining hall and traditional South Indian meals. Tell us how many guests are travelling and we will plan accordingly.",
    ),
    chips: [
      en("Guest Room"),
      en("Twin Bed Room"),
      en("Clean Washroom Facility"),
      en("Dining Hall"),
      en("Traditional Lunch"),
      en("South Indian Meals"),
    ],
  },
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
