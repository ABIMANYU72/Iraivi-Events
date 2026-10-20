import { en, type LocalizedString } from "@/lib/utils";

export type Testimonial = {
  quote: LocalizedString;
  author: LocalizedString;
  context?: LocalizedString;
};

export const home = {
  seo: {
    title: "Iraivi Events | Event Management in Mayiladuthurai & Thirukkadaiyur",
    description:
      "Iraivi Events plans milestone wedding ceremonies and weddings in Mayiladuthurai and Thirukkadaiyur, Tamil Nadu. Call or WhatsApp to begin.",
  },
  hero: {
    eyebrow: en("Event management in Mayiladuthurai & Thirukkadaiyur"),
    title: en("Celebrations planned with care, devotion and attention to every detail"),
    subline: en(
      "From milestone wedding ceremonies to family weddings, Iraivi Events takes care of the planning so your family can be present in every moment.",
    ),
    callLabel: en("Call +91 99628 40408"),
    whatsappLabel: en("WhatsApp us"),
    enquiryLabel: en("Send an enquiry"),
    highlights: [
      en("One point of contact"),
      en("Planned around your family's traditions"),
      en("Easy to reach by call or WhatsApp"),
    ],
  },
  promise: {
    phrases: [
      en("Listen first"),
      en("Plan clearly"),
      en("Coordinate calmly"),
      en("Celebrate together"),
    ],
  },
  zones: {
    heading: en("Two ways we celebrate with you"),
    subheading: en("Choose the occasion that fits your family."),
    cards: [
      {
        title: en("Milestone Weddings"),
        tag: en("60th · 70th · 80th"),
        text: en(
          "Honour your parents and grandparents with a ceremony arranged with dignity and comfort, planned around the traditions your family follows.",
        ),
        list: [
          en("Ceremonies at Thirukkadaiyur"),
          en("Stay and meals for your guests"),
          en("Planned around your priest and family"),
        ],
        buttonLabel: en("Explore Milestone Weddings"),
        href: "/60th-wedding-thirukkadaiyur",
      },
      {
        title: en("Weddings"),
        tag: en("Traditional and contemporary"),
        text: en(
          "From the first conversation to the final farewell, we coordinate the details of your wedding so both families can enjoy the celebration.",
        ),
        list: [
          en("Engagement, wedding and reception"),
          en("Full planning or selected services"),
          en("One coordinator from start to finish"),
        ],
        buttonLabel: en("Explore Weddings"),
        href: "/weddings",
      },
    ],
  },
  approach: {
    heading: en("Planning that begins with listening"),
    text: en(
      "Every family has its own customs, its own elders and its own way of celebrating. We start by listening to yours. Then we plan around what you tell us, and we keep you informed at every step.",
    ),
    notes: [
      en("We listen before we plan."),
      en("We explain before we quote."),
      en("We stay with you until the last guest leaves."),
    ],
  },
  process: {
    heading: en("How we work"),
    steps: [
      {
        title: en("Tell us about your celebration"),
        text: en(
          "Call, WhatsApp or fill in the short form. Share the occasion, the approximate date and the number of guests.",
        ),
      },
      {
        title: en("We plan it with you"),
        text: en(
          "We discuss your requirements, your family's customs and your budget, then prepare a clear plan and quote.",
        ),
      },
      {
        title: en("Celebrate without worry"),
        text: en(
          "Our team coordinates the arrangements on the day so you can focus on your family and the moment.",
        ),
      },
    ],
  },
  whyUs: {
    heading: en("Why families choose Iraivi Events"),
    items: [
      {
        icon: "user" as const,
        title: en("A single point of contact"),
        text: en(
          "One person to speak to, from the first call to the end of the event, so nothing gets lost between vendors.",
        ),
      },
      {
        icon: "tradition" as const,
        title: en("Respect for tradition"),
        text: en(
          "We plan around the customs and the timings your family and priest decide, and we never rush a ceremony.",
        ),
      },
      {
        icon: "comfort" as const,
        title: en("Comfort for elders"),
        text: en("Seating, access, rest and timing are planned with senior guests in mind."),
      },
      {
        icon: "clarity" as const,
        title: en("Clear communication"),
        text: en(
          "You know what is planned, who is doing what, and what it costs, before you commit.",
        ),
      },
    ],
  },
  cares: {
    heading: en("Everything in one place"),
    subheading: en("Choose what you need, or let us plan the whole celebration."),
    items: [
      {
        icon: "venue" as const,
        title: en("Venue and seating"),
        text: en("Spaces that suit your guests and your elders."),
      },
      {
        icon: "decoration" as const,
        title: en("Decoration and stage"),
        text: en("Entrance, stage and hall decoration that fits your family."),
      },
      {
        icon: "catering" as const,
        title: en("Catering coordination"),
        text: en("Menus and meal timing planned with your caterer."),
      },
      {
        icon: "photography" as const,
        title: en("Photography and videography"),
        text: en("Coordination so important moments are captured."),
      },
      {
        icon: "stay" as const,
        title: en("Guest welcome and stay"),
        text: en("A warm welcome and help with rooms for guests who travel."),
      },
      {
        icon: "day" as const,
        title: en("On-the-day coordination"),
        text: en("A team that manages the schedule so you do not have to."),
      },
    ],
  },
  works: {
    heading: en("Recent celebrations"),
    subheading: en("A look at the kind of celebrations we plan."),
    linkLabel: en("View all our works"),
    href: "/ourworks",
  },
  testimonials: {
    heading: en("Words from families"),
    /** Add entries here and the section appears automatically. */
    items: [] as Testimonial[],
  },
  faqTeaser: {
    heading: en("Common questions"),
    linkLabel: en("See all FAQs"),
    href: "/faqs",
  },
  cta: {
    heading: en("Let us help you plan your celebration"),
    text: en("Call, WhatsApp or send an enquiry. We will get back to you."),
    sideNote: en(
      "Prefer to talk? Call +91 99628 40408. We are happy to answer questions before you decide anything.",
    ),
    source: "main-home",
  },
} as const;
