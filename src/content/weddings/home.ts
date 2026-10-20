import { en } from "@/lib/utils";

/** Shared by the home and services pages (stage names, texts and the service list). */
export const weddingStages = [
  {
    id: "engagement",
    title: en("Engagement"),
    text: en("A warm, well-organised function to begin your celebrations."),
    /** Option value in the enquiry form's "Type of celebration" select */
    eventType: en("Engagement"),
    /** One-line description used on the Services page */
    description: en("A warm start to your celebrations, with both families together."),
  },
  {
    id: "wedding",
    title: en("Wedding"),
    text: en(
      "The main ceremony, arranged around your families' customs and your priest's timings.",
    ),
    eventType: en("Wedding"),
    description: en("The main ceremony, arranged around your customs and your priest's timings."),
  },
  {
    id: "reception",
    title: en("Reception"),
    text: en("An evening of celebration for family, friends and guests, planned with care."),
    eventType: en("Reception"),
    description: en("An evening to celebrate with family, friends and guests."),
  },
] as const;

export const weddingServices = [
  {
    icon: "venue" as const,
    title: en("Venue and hall"),
    text: en("Help with choosing and arranging the venue, seating and layout."),
  },
  {
    icon: "decoration" as const,
    title: en("Decoration and stage"),
    text: en("Entrance, stage and hall decoration that fits your style."),
  },
  {
    icon: "catering" as const,
    title: en("Catering coordination"),
    text: en("Menu planning and coordination with your caterer."),
  },
  {
    icon: "photography" as const,
    title: en("Photography and videography"),
    text: en("Coordination with your photographers and videographers so key moments are covered."),
  },
  {
    icon: "stay" as const,
    title: en("Guest welcome and stay"),
    text: en("Warm welcome for guests, and help with accommodation for those travelling in."),
  },
  {
    icon: "day" as const,
    title: en("On-the-day coordination"),
    text: en("A team that manages the schedule and the details on the day."),
  },
] as const;

export const weddingProcess = {
  heading: en("How we work"),
  steps: [
    {
      title: en("Tell us your plans"),
      text: en(
        "Share the date, the venue if you have one, the number of guests and what you have in mind.",
      ),
    },
    {
      title: en("We plan with you"),
      text: en(
        "We discuss your requirements, your families' customs and your budget, then prepare a clear plan and quote.",
      ),
    },
    {
      title: en("We coordinate"),
      text: en("We arrange and confirm the services, and keep you updated as things move forward."),
    },
    {
      title: en("Enjoy your day"),
      text: en(
        "Our team manages the details on the day, so you and your families can enjoy every moment.",
      ),
    },
  ],
} as const;

export const weddingsHome = {
  seo: {
    title: "Wedding Planner in Mayiladuthurai & Thirukkadaiyur | Iraivi Events",
    description:
      "Iraivi Events plans weddings, engagements and receptions in Mayiladuthurai and Thirukkadaiyur, Tamil Nadu. Call or WhatsApp to start planning.",
  },
  hero: {
    eyebrow: en("Weddings by Iraivi Events"),
    title: en("Your wedding, planned with warmth and attention to every detail"),
    subline: en(
      "From the first conversation to the last guest's farewell, we coordinate the arrangements so both families can enjoy every moment.",
    ),
    callLabel: en("Call Now"),
    whatsappLabel: en("WhatsApp us"),
    enquiryLabel: en("Plan your wedding"),
    highlights: [
      en("One point of contact"),
      en("Traditional and contemporary styles"),
      en("Easy to reach by call or WhatsApp"),
    ],
  },
  stages: {
    heading: en("Every stage of your celebration"),
    subheading: en("Plan one function or the whole celebration with us."),
    planButton: en("Plan this"),
    detailsLabel: en("Details"),
  },
  styles: {
    heading: en("Traditional, contemporary, or both"),
    text: en(
      "Some families want every custom kept exactly. Others want a fresh look with the traditions that matter most. We plan for both, and for everything between.",
    ),
    items: [
      { title: en("Traditional"), text: en("Customs and priest's timings come first.") },
      { title: en("Contemporary"), text: en("Fresh ideas for decoration, stage and flow.") },
      { title: en("A blend"), text: en("Keep what matters, modernise the rest.") },
    ],
  },
  services: {
    heading: en("What we take care of"),
    subheading: en("Choose the services you need, or let us plan the whole celebration."),
  },
  modes: {
    heading: en("Work with us your way"),
    linkLabel: en("See how we can help"),
  },
  planningNotes: {
    heading: en("Things we help you think through"),
    items: [
      en("Date and priest's timings"),
      en("Venue and guest numbers"),
      en("Seating and stage layout"),
      en("Menu and serving plan"),
      en("Photography and videography"),
      en("Rooms for guests who travel"),
      en("The day's schedule"),
    ],
  },
  whyUs: {
    heading: en("Why families choose us"),
    items: [
      {
        icon: "user" as const,
        title: en("One point of contact"),
        text: en("One person to speak to from the first call to the last day."),
      },
      {
        icon: "tradition" as const,
        title: en("Respect for tradition"),
        text: en("We plan around your families' customs and your priest's timings."),
      },
      {
        icon: "comfort" as const,
        title: en("Modern where you want it"),
        text: en("Fresh ideas for decoration, stage and flow, while keeping what matters to you."),
      },
      {
        icon: "clarity" as const,
        title: en("Clear communication"),
        text: en(
          "You know what is planned, who is doing what, and what it will cost, before you commit.",
        ),
      },
    ],
  },
  works: {
    heading: en("Recent celebrations"),
    subheading: en("A look at the kind of weddings we plan."),
    linkLabel: en("View all our works"),
  },
  testimonials: { heading: en("Words from families") },
  faqTeaser: {
    heading: en("Common questions"),
    linkLabel: en("See all FAQs"),
  },
  cta: {
    heading: en("Let us help you plan your wedding"),
    text: en("Call, WhatsApp or send your details. We will get back to you."),
    lead: en("Share what you know. We will help you with the rest."),
    source: "weddings-home",
  },
} as const;
