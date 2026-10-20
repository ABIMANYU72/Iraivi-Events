import { en, type LocalizedString } from "@/lib/utils";

export type WeddingsFaqCategoryId = "booking" | "services" | "families" | "general";

export type WeddingsFaq = {
  id: string;
  category: WeddingsFaqCategoryId;
  question: LocalizedString;
  answer: LocalizedString;
  featured?: boolean;
  /** Optional link shown after the answer (used by the Milestone Weddings FAQ) */
  link?: { label: LocalizedString; zone: "milestone" };
};

export const weddingsFaqPage = {
  seo: {
    title: "Wedding Planning FAQs",
    description:
      "Answers to common questions about planning a wedding, engagement or reception with Iraivi Events.",
  },
  title: en("Frequently Asked Questions"),
  intro: en("Quick answers to common questions. Cannot find yours? Call or WhatsApp us."),
  cta: {
    heading: en("Still have a question?"),
    text: en("Call or message us and we will help."),
    source: "weddings-faqs",
  },
} as const;

export const weddingsFaqCategories: Array<{
  id: WeddingsFaqCategoryId;
  label: LocalizedString;
}> = [
  { id: "booking", label: en("Booking") },
  { id: "services", label: en("Services") },
  { id: "families", label: en("Families and customs") },
  { id: "general", label: en("General") },
];

export const weddingsFaqs: WeddingsFaq[] = [
  {
    id: "q-how-to-start",
    category: "booking",
    featured: true,
    question: en("How do I start planning my wedding with you?"),
    answer: en(
      "Call or WhatsApp us, or send your details through the enquiry form. Tell us the date, the venue if you have one, the number of guests and what you have in mind. We will then discuss your plans and prepare a clear plan and quote.",
    ),
  },
  {
    id: "q-what-celebrations",
    category: "booking",
    featured: true,
    question: en("Which celebrations do you plan?"),
    answer: en(
      "We plan weddings, engagements and receptions. You can plan a single function or the whole celebration with us.",
    ),
  },
  {
    id: "q-quote",
    category: "booking",
    featured: true,
    question: en("Will I get a quote before I commit?"),
    answer: en(
      "Yes. Every wedding is different, so we prepare a quote after understanding your plans. You will know what is included before you decide.",
    ),
  },
  {
    id: "q-how-early",
    category: "booking",
    featured: true,
    question: en("How early should I contact you?"),
    answer: en(
      "As early as you can. Venues and vendors fill up, especially in busy wedding seasons. If your date is close, call us anyway and we will tell you what is possible.",
    ),
  },
  {
    id: "q-changes",
    category: "booking",
    question: en("Can plans be changed after booking?"),
    answer: en(
      "Plans do change, and we understand that. Tell us as early as possible and we will explain how the change affects the arrangements and the cost.",
    ),
  },
  {
    id: "q-full-or-partial",
    category: "services",
    question: en("Do I have to book the full planning?"),
    answer: en(
      "No. You can choose full wedding planning, selected services, or day-of coordination, depending on what your families need.",
    ),
  },
  {
    id: "q-what-included",
    category: "services",
    question: en("What do your services include?"),
    answer: en(
      "Depending on your plan, we can coordinate the venue, decoration and stage, catering, photography and videography, guest welcome and stay, and the schedule on the day. We confirm exactly what is included in your quote.",
    ),
  },
  {
    id: "q-vendors",
    category: "services",
    question: en("Can I use my own caterer, decorator or photographer?"),
    answer: en(
      "Yes. Tell us who you are working with and we will coordinate with them. If you would like suggestions, we can help.",
    ),
  },
  {
    id: "q-venue",
    category: "services",
    question: en("Do you help find a venue?"),
    answer: en(
      "Yes. If you do not have a venue yet, tell us your date, guest count and preferences and we will help you with options.",
    ),
  },
  {
    id: "q-styles",
    category: "services",
    question: en("Do you plan traditional or contemporary weddings?"),
    answer: en(
      "Both. Tell us the style you want, and your families' customs, and we plan around them.",
    ),
  },
  {
    id: "q-customs",
    category: "families",
    question: en("Will you follow our families' customs?"),
    answer: en(
      "Yes. Your customs and your priest's timings guide the ceremony, and we arrange everything around them.",
    ),
  },
  {
    id: "q-two-families",
    category: "families",
    question: en("Can you coordinate with both families?"),
    answer: en(
      "Yes. We can speak to both families and keep everyone informed, so that decisions are clear and nobody is left out.",
    ),
  },
  {
    id: "q-other-city",
    category: "families",
    question: en("Can I plan from another city?"),
    answer: en(
      "Yes. You can share details and discuss the plan by phone and WhatsApp, and we coordinate the arrangements locally. Call us to talk it through.",
    ),
  },
  {
    id: "q-where",
    category: "general",
    question: en("Where are you based?"),
    answer: en(
      "We are at 159-A, Pattamangala Street, Next to TRENDS, Mayiladuthurai, and we serve families in and around Mayiladuthurai and Thirukkadaiyur.",
    ),
  },
  {
    id: "q-milestone",
    category: "general",
    question: en("Do you also plan 60th, 70th and 80th wedding ceremonies?"),
    answer: en(
      "Yes. Our Milestone Weddings service plans these ceremonies at Thirukkadaiyur. You can find it from the link on this site.",
    ),
    link: { label: en("Visit Milestone Weddings"), zone: "milestone" },
  },
  {
    id: "q-full-or-part",
    category: "services",
    question: en("Can you help with only part of the wedding?"),
    answer: en("Yes. You can choose full planning, selected services or day-of coordination."),
  },
  {
    id: "q-venue-help",
    category: "services",
    question: en("Can you help us find a venue?"),
    answer: en("Yes. Tell us your guest count, area and budget and we will suggest options."),
  },
];
