/** Zone 2 (Milestone Weddings) settings. Owner-editable flags live here. */
export const MILESTONE_BASE = "/60th-wedding-thirukkadaiyur";

export const milestone = {
  zone: "milestone",
  base: MILESTONE_BASE,
  brandLine: "Thirukkadaiyur Wedding Planner",
  showHours: false,
  /** Existing public claims from the live site; switch off to hide them. */
  SHOW_TRUST_STATS: true,
  SHOW_GOOGLE_RATING: true,
  googleRatingText: "Google 4.8 ★",
  /** Review markup is off: Google does not show stars for a business's own testimonials. */
  ENABLE_REVIEW_SCHEMA: false,
  /** Also respects the global ENABLE_BLOG in features.ts */
  ENABLE_BLOG: true,
  pricing: {
    /** "on-request" shows onRequestText; "from" shows fromText using startingFrom */
    display: "on-request" as "on-request" | "from",
    startingFrom: 90000,
    currency: "INR",
    onRequestText: "Price shared on call",
    fromText: "Packages start from ₹90,000. Final cost depends on your selection.",
  },
  stats: [
    { value: "15+", label: "Years" },
    { value: "250+", label: "Ceremonies" },
    { value: "100%", label: "Satisfaction" },
  ],
  whatsappMessage:
    "Hello Iraivi Events, I would like to plan a 60th, 70th or 80th wedding ceremony at Thirukkadaiyur.",
};

export type MilestoneSettings = typeof milestone;
