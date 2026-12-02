import { MILESTONE_BASE } from "@/config/milestone";
import { WEDDINGS_BASE } from "@/config/weddings";
import { en } from "@/lib/utils";

/** The one About page of all three sites. */
export const about = {
  seo: {
    /** Used as written, without the "| Iraivi Events" suffix */
    title: "About Us | Iraivi Events, Mayiladuthurai and Thirukadaiyur",
    breadcrumb: "About Us",
    description:
      "Event management company in Mayiladuthurai and Thirukadaiyur, Tamil Nadu, known for 60th, 70th and 80th wedding ceremonies. Now planning weddings too.",
  },
  hero: {
    eyebrow: en("About Iraivi Events"),
    title: en("Rooted in family, faith and care."),
    subline: en(
      "From one milestone ceremony at Thirukadaiyur to weddings across Mayiladuthurai, we take every worry on ourselves so your family can simply be present.",
    ),
    /** Followed by the phone number */
    call: en("Call"),
    readStory: en("Read our story"),
    chips: [en("Mayiladuthurai and Thirukadaiyur"), en("15+ years"), en("250+ ceremonies")],
    chipsLabel: en("At a glance"),
    portrait: { file: "/images/milestone/about-portrait.webp", width: 900, height: 1350 },
  },
  stats: [
    { value: "15+", label: "Years" },
    { value: "250+", label: "Milestone ceremonies" },
    // TODO(owner): keep "100%" only if the owner confirms it. Otherwise delete this line.
    { value: "100%", label: "Satisfaction" },
  ],
  services: {
    heading: en("What we do"),
    cards: [
      {
        title: en("Milestone Weddings"),
        text: en(
          "The 60th (Shashtiabdapoorthi), 70th (Bheema Ratha Shanthi) and 80th (Sathabhishekam) wedding ceremonies at Thirukadaiyur, planned around your family's traditions.",
        ),
        links: [
          {
            label: en("60th: Shashtiabdapoorthi"),
            href: `${MILESTONE_BASE}/services#shashtiabdapoorthi`,
          },
          {
            label: en("70th: Bheema Ratha Shanthi"),
            href: `${MILESTONE_BASE}/services#bheema-ratha-shanthi`,
          },
          { label: en("80th: Sathabhishekam"), href: `${MILESTONE_BASE}/services#sathabhishekam` },
        ],
        primary: { label: en("Explore Milestone Weddings"), href: MILESTONE_BASE },
      },
      {
        title: en("Weddings"),
        text: en(
          "Engagement, wedding and reception, planned with both families in and around Mayiladuthurai and Thirukadaiyur.",
        ),
        links: [
          { label: en("Engagement"), href: `${WEDDINGS_BASE}/services#engagement` },
          { label: en("Wedding"), href: `${WEDDINGS_BASE}/services#wedding` },
          { label: en("Reception"), href: `${WEDDINGS_BASE}/services#reception` },
        ],
        primary: { label: en("Explore Weddings"), href: WEDDINGS_BASE },
      },
    ],
  },
  process: {
    heading: en("How we work"),
    steps: [
      {
        title: en("Listen"),
        text: en(
          "We ask about your family first. Your customs, your kuladeivam, your native place and what you have always dreamed of for this day.",
        ),
      },
      {
        title: en("Plan"),
        text: en(
          "From that conversation we build the plan: muhurtham, priests, hall, stay, meals, flowers and photographs.",
        ),
      },
      {
        title: en("Be there"),
        text: en(
          "On the day, everything is already in place and the only thing left for you to do is to be with your family.",
        ),
      },
    ],
  },
  values: {
    heading: en("What we stand for"),
    intro: en("We treat every family's celebration as if it were our own."),
    items: [
      {
        title: en("Respect for tradition"),
        text: en("Your customs and your priest's guidance come first."),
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
        text: en(
          "We confirm, follow up and coordinate, so you do not have to chase, and we are with you through the ceremony.",
        ),
      },
    ],
  },
  promise: {
    heading: en("Our promises"),
    items: [
      {
        title: en("Authentic to your customs"),
        text: en(
          "Learned priests, correct sankalpam and every ritual done as your family's tradition and the scriptures ask.",
        ),
      },
      {
        title: en("Everything in one place"),
        text: en("Ceremony, stay, food, flowers and photography, looked after by one team."),
      },
      {
        title: en("A clear plan before you commit"),
        text: en("You know what is included and what it costs before you decide."),
      },
      {
        title: en("We answer, and we show up"),
        text: en("We answer your calls and messages, and we are with you on the day."),
      },
    ],
  },
  area: {
    heading: en("Where we work"),
    text: en(
      "We are based in Mayiladuthurai and Thirukadaiyur and serve families in and around these places.",
    ),
    remote: [
      en(
        "Living in another city or country? We send you the plan, photographs of the hall and the list of everything that will be done, and stay in touch on WhatsApp until you land.",
      ),
      en("Planning from another city? Call or WhatsApp us and we will talk it through."),
    ],
    card: {
      address: en("Address"),
      hours: en("Hours"),
      phone: en("Call us"),
      whatsapp: en("Chat on WhatsApp"),
    },
  },
  cta: {
    heading: en("Tell us about your celebration."),
    milestone: {
      title: en("Planning a milestone ceremony?"),
      text: en(
        "Dates at Thirukadaiyur fill up months ahead, especially on auspicious days. Tell us the date you have in mind and we will tell you honestly what is possible.",
      ),
      call: en("Call"),
      enquire: en("Send an enquiry"),
    },
    weddings: {
      title: en("Planning a wedding?"),
      text: en("A rough idea is enough. We will help you with the rest."),
      call: en("Call"),
      enquire: en("Send an enquiry"),
    },
  },
} as const;
