import { en, type LocalizedString } from "@/lib/utils";

export type FaqCategoryId = "booking" | "services" | "general";

export type Faq = {
  id: string;
  category: FaqCategoryId;
  question: LocalizedString;
  answer: LocalizedString;
  featured?: boolean;
};

export const faqPage = {
  seo: {
    title: "Frequently Asked Questions",
    description:
      "Answers to common questions about planning milestone wedding ceremonies and weddings with Iraivi Events.",
  },
  title: en("Frequently Asked Questions"),
  intro: en("Quick answers to common questions. Cannot find yours? Call or WhatsApp us."),
  cta: {
    heading: en("Still have a question?"),
    text: en("We are happy to help."),
    source: "main-faqs",
  },
} as const;

export const faqCategories: Array<{ id: FaqCategoryId; label: LocalizedString }> = [
  { id: "booking", label: en("Booking") },
  { id: "services", label: en("Services") },
  { id: "general", label: en("General") },
];

export const faqs: Faq[] = [
  {
    id: "q-how-to-enquire",
    category: "booking",
    featured: true,
    question: en("How do I enquire or book?"),
    answer: en(
      "Call us on +91 99628 40408, message us on WhatsApp, or fill in the enquiry form on our Contact page. Tell us the occasion, the approximate date and the number of guests, and we will take it from there.",
    ),
  },
  {
    id: "q-how-early",
    category: "booking",
    featured: true,
    question: en("How early should I contact you?"),
    answer: en(
      "As early as you can. For milestone celebrations and busy wedding seasons, contacting us two to three months ahead gives comfortable time for planning. If your date is closer, call us anyway and we will tell you honestly what is possible.",
    ),
  },
  {
    id: "q-quote",
    category: "booking",
    featured: true,
    question: en("Will I get a quote before I commit?"),
    answer: en(
      "Yes. Every celebration is different, so we prepare a quote after understanding your requirements. You will know what is included before you decide.",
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
    id: "q-events",
    category: "services",
    featured: true,
    question: en("What kinds of celebrations do you plan?"),
    answer: en(
      "We plan milestone wedding celebrations (60th, 70th and 80th) and weddings. You can read about each on our Services page.",
    ),
  },
  {
    id: "q-milestone",
    category: "services",
    question: en("What is a milestone wedding celebration?"),
    answer: en(
      "It is a ceremony held to honour a couple who have completed a significant number of years together, such as the 60th, 70th or 80th wedding anniversary. The customs followed differ from family to family, so we plan around what your family and priest decide.",
    ),
  },
  {
    id: "q-what-included",
    category: "services",
    question: en("What do your services include?"),
    answer: en(
      "Depending on the celebration, we can coordinate the venue, decoration, catering, photography and videography, guest hospitality and coordination with your priest and family. We will confirm exactly what is included in your quote.",
    ),
  },
  {
    id: "q-priest",
    category: "services",
    question: en("Do you arrange the priest and the ritual items?"),
    answer: en(
      "Your family usually knows the priest and the traditions they wish to follow. We coordinate with your priest and help with arrangements as you ask. Tell us what you need and we will confirm it in your plan.",
    ),
  },
  {
    id: "q-area",
    category: "general",
    question: en("Which areas do you serve?"),
    answer: en(
      "We are based in Mayiladuthurai and Thirukkadaiyur and serve families in and around these places. If you are planning from another city, call or WhatsApp us and we will talk it through.",
    ),
  },
  {
    id: "q-elders",
    category: "general",
    question: en("Can you plan with elders' comfort in mind?"),
    answer: en(
      "Yes. Seating, access, rest and timing are planned with senior guests in mind. Tell us about any specific needs and we will build them into the plan.",
    ),
  },
  {
    id: "q-contact",
    category: "general",
    question: en("What is the fastest way to reach you?"),
    answer: en(
      "Call or WhatsApp +91 99628 40408. We also respond to enquiries sent through the website form.",
    ),
  },
  {
    id: "q-see-work",
    category: "general",
    question: en("Can I see examples of your work?"),
    answer: en(
      "You can see the kind of celebrations we plan on our Our Works page. Call or WhatsApp us if you would like to discuss your own plans.",
    ),
  },
  {
    id: "q-visit",
    category: "booking",
    question: en("Can we visit your office before booking?"),
    answer: en("Yes. Please call us first so that we can be available to meet you."),
  },
  {
    id: "q-language",
    category: "general",
    question: en("Which languages do you speak?"),
    answer: en("We speak Tamil and English. Tell us which you are more comfortable with."),
  },
  {
    id: "q-small",
    category: "services",
    question: en("Do you plan small, family-only celebrations?"),
    answer: en("Yes. Tell us about your plans and we will suggest what suits you."),
  },
];
