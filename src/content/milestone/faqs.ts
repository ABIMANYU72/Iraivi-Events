import { en, type LocalizedString } from "@/lib/utils";

export type MilestoneFaqCategoryId = "booking" | "ceremonies" | "arrangements" | "general";

export type MilestoneFaq = {
  id: string;
  category: MilestoneFaqCategoryId;
  question: LocalizedString;
  answer: LocalizedString;
  featured?: boolean;
};

export const milestoneFaqPage = {
  seo: {
    title: "Frequently Asked Questions",
    description:
      "Answers about planning Shashtiapthapoorthi, Bheema Ratha Shanthi and Sadabishekam ceremonies at Thirukkadaiyur with Iraivi Events.",
  },
  title: en("Frequently Asked Questions"),
  intro: en("Quick answers to common questions. Cannot find yours? Call or WhatsApp us."),
  cta: {
    heading: en("Still have a question?"),
    text: en("Call or message us and we will help."),
    source: "milestone-faqs",
  },
} as const;

export const milestoneFaqCategories: Array<{ id: MilestoneFaqCategoryId; label: LocalizedString }> =
  [
    { id: "booking", label: en("Booking") },
    { id: "ceremonies", label: en("Ceremonies") },
    { id: "arrangements", label: en("Arrangements") },
    { id: "general", label: en("General") },
  ];

export const milestoneFaqs: MilestoneFaq[] = [
  {
    id: "q-how-to-start",
    category: "booking",
    featured: true,
    question: en("How do I start planning a ceremony with you?"),
    answer: en(
      "Call or message us with the date, the location you prefer, the number of guests and any specific traditions. We then send you a personalised plan with venue options, rituals and all arrangements. Once you confirm, we take care of everything.",
    ),
  },
  {
    id: "q-what-details",
    category: "booking",
    featured: true,
    question: en("What details should I share first?"),
    answer: en(
      "The approximate date, where you would like the ceremony, how many guests you expect, and any traditions your family follows. If you do not know all of this yet, share what you have and we will help with the rest.",
    ),
  },
  {
    id: "q-cost-before",
    category: "booking",
    featured: true,
    question: en("Will I know the cost before I confirm?"),
    answer: en(
      "Yes. You receive a personalised plan with the arrangements and the cost before you decide. Call or WhatsApp us to begin.",
    ),
  },
  {
    id: "q-other-city",
    category: "booking",
    featured: true,
    question: en("Can I plan from another city?"),
    answer: en(
      "Yes. Many families plan from other places. You can share details and discuss the plan by phone and WhatsApp, and we coordinate the arrangements here.",
    ),
  },
  {
    id: "q-how-early",
    category: "booking",
    question: en("How early should I contact you?"),
    answer: en(
      "As early as you can. Dates need to suit your family and your priest, and guests often travel from other cities. If your date is close, call us anyway and we will tell you what is possible.",
    ),
  },
  {
    id: "q-which-ceremonies",
    category: "ceremonies",
    question: en("Which ceremonies do you arrange?"),
    answer: en(
      "We arrange Shashtiapthapoorthi (60th), Bheema Ratha Shanthi (70th) and Sadabishekam (80th) wedding ceremonies.",
    ),
  },
  {
    id: "q-traditions",
    category: "ceremonies",
    question: en("Will you follow our family's traditions?"),
    answer: en(
      "Yes. Tell us the traditions your family follows when you share your details, and we plan the ceremony around them and around your priest's guidance.",
    ),
  },
  {
    id: "q-which-one",
    category: "ceremonies",
    question: en("How do we know which ceremony applies to us?"),
    answer: en(
      "Your family priest can tell you which ceremony and which year suits your family's way of counting. Once you know, we can plan it.",
    ),
  },
  {
    id: "q-priest",
    category: "ceremonies",
    question: en("Do I still need to speak to our priest?"),
    answer: en(
      "Yes. Dates, timings and the order of rituals come from your family's tradition and priest. We arrange the setup and logistics around that.",
    ),
  },
  {
    id: "q-options",
    category: "arrangements",
    question: en("What are the arrangement options?"),
    answer: en(
      "Arrangements are based on guest count (50 or 100 guests), the number of sessions (Oru Kaalam or Irandu Kaalam) and the service level (Basic or Premium). The right combination depends on your guests and preferences, and we explain it when we talk.",
    ),
  },
  {
    id: "q-basic-premium",
    category: "arrangements",
    question: en("What is the difference between Basic and Premium?"),
    answer: en(
      "Our gallery shows both services so you can see the difference. Exact inclusions depend on the arrangement you choose, and we confirm them in your plan.",
    ),
  },
  {
    id: "q-elders",
    category: "arrangements",
    question: en("Will elders be comfortable?"),
    answer: en(
      "Comfort and respect for elders are central to how we plan. Tell us about any needs, and we build them into the arrangements.",
    ),
  },
  {
    id: "q-stay-meals",
    category: "arrangements",
    question: en("Do you help with stay and meals for guests?"),
    answer: en(
      "Our gallery shows guest rooms, dining and traditional South Indian meals as part of our arrangements. Whether they suit your plan depends on the arrangement you choose, and we confirm this in your plan.",
    ),
  },
  {
    id: "q-where",
    category: "general",
    question: en("Where are you based?"),
    answer: en(
      "We are at 159-A, Pattamangala Street, Next to TRENDS, Mayiladuthurai, and we arrange ceremonies at Thirukkadaiyur.",
    ),
  },
  {
    id: "q-contact",
    category: "general",
    question: en("What is the fastest way to reach you?"),
    answer: en("Call or WhatsApp +91 99628 40408."),
  },
  {
    id: "q-stay",
    category: "arrangements",
    question: en("Do you help with rooms and meals for guests?"),
    answer: en(
      "Our gallery shows guest rooms, dining halls and traditional South Indian meals. Tell us the number of guests and we will explain the options.",
    ),
  },
  {
    id: "q-photos",
    category: "general",
    question: en("Where can I see photos?"),
    answer: en(
      "Our gallery has photos of Basic and Premium service ceremonies. You can also see more on our social pages.",
    ),
  },
  {
    id: "q-elders-first",
    category: "arrangements",
    question: en("Will the couple being honoured be comfortable?"),
    answer: en("Yes. Seating, rest and timing are planned with them and senior guests in mind."),
  },
];
