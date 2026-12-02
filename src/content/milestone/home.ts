import { en } from "@/lib/utils";

const ceremonyText = en(
  "Arranged with care, tradition and respect for elders and your family's customs.",
);

/** Shared by the home, services and about pages. */
export const milestoneProcess = {
  heading: en("How it works"),
  subheading: en("Arrange your 60th, 70th & 80th wedding ceremonies in 3 easy steps"),
  steps: [
    {
      title: en("Share your details"),
      text: en(
        "Call or message us with the date, desired location, number of guests, and any specific traditions.",
      ),
      image: { file: "step1.webp", alt: en("Step 1: Share your details") },
    },
    {
      title: en("Receive a tailored plan"),
      text: en(
        "We'll provide a personalized plan with venue options, rituals, and all arrangements.",
      ),
      image: { file: "step2.webp", alt: en("Step 2: Receive a tailored plan") },
    },
    {
      title: en("Confirm and relax"),
      text: en("Finalize the details, and we'll take care of everything."),
      image: { file: "step3.webp", alt: en("Step 3: Confirm and relax") },
    },
  ],
} as const;

/** The about copy is used on the home page block and again on the About page. */
export const milestoneAbout = {
  heading: en("About Us"),
  tagline: en("Dedicated to honoring your precious milestones by blending tradition with care."),
  points: [
    {
      title: en("Our Approach"),
      text: en(
        "We meticulously plan and execute Shashtiabdapoorthi and Sathabhishekam ceremonies, ensuring that every ritual is authentic and respectful.",
      ),
    },
    {
      title: en("Our Commitment"),
      text: en(
        "We focus on attention to detail and respect for tradition. We aim to create a memorable and stress-free celebration for you and your loved ones.",
      ),
    },
    {
      title: en("Our Experience"),
      text: en(
        "With years of experience in arranging and conducting traditional South Indian ceremonies, we have built a trusted reputation for excellence.",
      ),
    },
  ],
  callLink: en("Call us to start planning your special ceremony"),
  image: { file: "about.webp", alt: en("Traditional ceremony") },
} as const;

export const milestoneWhyUs = {
  heading: en("Why Families Trust Us"),
  subheading: en("Our dedication to your family's celebrations has made us a trusted choice."),
  items: [
    {
      icon: "user" as const,
      title: en("Experienced Team"),
      text: en(
        "Years of expertise in arranging and conducting traditional South Indian ceremonies.",
      ),
    },
    {
      icon: "comfort" as const,
      title: en("Personalized Service"),
      text: en("Tailored services to meet the unique needs of each family."),
    },
    {
      icon: "tradition" as const,
      title: en("Cultural Authenticity"),
      text: en("Upholding tradition and sanctity of every ceremony with care."),
    },
  ],
} as const;

export const milestoneCeremonies = [
  {
    id: "shashtiabdapoorthi",
    /** Short id used in ?ceremony= on the Contact page */
    queryId: "60th",
    title: en("Shashtiabdapoorthi"),
    tag: en("60th wedding ceremony"),
    text: ceremonyText,
    /** Option value in the enquiry form's Ceremony select */
    eventType: en("60th wedding (Shashtiabdapoorthi)"),
  },
  {
    id: "bheema-ratha-shanthi",
    /** Short id used in ?ceremony= on the Contact page */
    queryId: "70th",
    title: en("Bheema Ratha Shanthi"),
    tag: en("70th wedding ceremony"),
    text: ceremonyText,
    eventType: en("70th wedding (Bheema Ratha Shanthi)"),
  },
  {
    id: "sathabhishekam",
    /** Short id used in ?ceremony= on the Contact page */
    queryId: "80th",
    title: en("Sathabhishekam"),
    tag: en("80th wedding ceremony"),
    text: ceremonyText,
    eventType: en("80th wedding (Sathabhishekam)"),
  },
] as const;

/** Footer line on each ceremony card and service block */
export const ceremonyCustomsNote = en(
  "Customs differ by family. Your priest guides the ceremony and we arrange around it.",
);

/** Shown on the home page "Moments" strip. Each caption is looked up in the real gallery. */
export const milestoneMoments = {
  heading: en("Moments from our ceremonies"),
  subheading: en("From the first pooja to the family meal, a look at what we arrange."),
  captions: [
    "Pooja Arrangement",
    "Altar Decoration",
    "Temple Procession",
    "Elephant Blessing",
    "Homam Ceremony",
    "Abhishekam Ceremony",
    "Traditional Music Program",
    "Family Group Photo",
    "Traditional Lunch",
    "Guest Room",
  ],
  linkLabel: en("Visit Our Celebrations!"),
} as const;

/**
 * Basic and Premium side by side. The chips only pick which gallery photos each card shows, by
 * caption; they are not displayed.
 */
export const milestoneCompare = {
  heading: en("See the difference in our gallery"),
  basic: {
    id: "basic",
    title: en("Basic service ceremonies"),
    chips: [
      en("Pooja Arrangement"),
      en("Prasadam Setup"),
      en("Altar Decoration"),
      en("Function Hall"),
      en("Seating Arrangement"),
      en("Family Procession Ceremony"),
      en("Guest Room"),
      en("Dining Hall"),
      en("South Indian Meals"),
    ],
    buttonLabel: en("See Basic photos"),
    path: "/gallery?level=basic",
  },
  premium: {
    id: "premium",
    title: en("Premium service ceremonies"),
    chips: [
      en("Welcome Decoration"),
      en("Lighted Entrance Path"),
      en("Grand Mandapam Setup"),
      en("Homam Ceremony"),
      en("Abhishekam Ceremony"),
      en("Traditional Music Program"),
      en("Family Portrait"),
      en("Premium Guest Room"),
      en("Guest Dining"),
    ],
    buttonLabel: en("See Premium photos"),
    path: "/gallery?level=premium",
  },
  footnote: en(
    "Exact inclusions depend on the arrangement you choose and are confirmed in your plan.",
  ),
} as const;

export const milestoneDistance = {
  heading: en("Planning from another city?"),
  text: en(
    "Many families plan their parents' ceremony from far away. You can share details and talk through the plan by phone and WhatsApp, and we coordinate the arrangements here at Thirukadaiyur.",
  ),
  steps: [en("Call or WhatsApp us"), en("Receive your plan"), en("Travel in and take part")],
  buttonLabel: en("Talk to us on WhatsApp"),
} as const;

export const milestoneHome = {
  seo: {
    title: "Milestone Weddings by Iraivi Events | 60th & 80th Wedding Planner in Thirukadaiyur",
    description:
      "Iraivi Events arranges 60th, 70th and 80th wedding ceremonies at Thirukadaiyur with care, tradition and respect for elders. Call +91 99628 40408.",
  },
  hero: {
    eyebrow: en("Thirukadaiyur Wedding Planner"),
    title: en("60th, 70th & 80th wedding ceremonies at Thirukadaiyur"),
    subline: en(
      "Shashtiabdapoorthi and Sathabhishekam ceremonies arranged with care, tradition and respect for elders and family customs.",
    ),
    /** The one hero button: goes to the Contact page at the form */
    cta: en("Send an Enquiry"),
    reassurance: [
      en("Arranged around your family's customs"),
      en("Stay and meals for your guests"),
      en("Plan from anywhere by call or WhatsApp"),
    ],
    image: { file: "cover.webp", alt: en("60th & 80th wedding ceremony at Thirukadaiyur") },
  },
  trust: {
    heading: en("Trusted for 60th & 80th Ceremonies"),
    text: en(
      "We focus on arranging Shashtiabdapoorthi and Sathabhishekam ceremonies, handling every detail with care, tradition, and respect for elders and family customs.",
    ),
    image: { file: "trust.webp", alt: en("Trusted for 60th and 80th ceremonies") },
  },
  ceremonies: {
    heading: en("Ceremonies we arrange"),
    subheading: en(
      "Every family follows its own customs. Tell us yours and we will arrange accordingly.",
    ),
    linkLabel: en("Learn more"),
  },
  gallery: {
    heading: en("Our Photo Gallery"),
    subheading: en("Selected moments from Shashtiabdapoorthi and Sathabhishekam ceremonies."),
    buttonLabel: en("View More Photos"),
    imageAlt: en("Moment from a Shashtiabdapoorthi or Sathabhishekam ceremony"),
  },
  faqTeaser: {
    heading: en("Common questions"),
    linkLabel: en("See all FAQs"),
  },
} as const;
