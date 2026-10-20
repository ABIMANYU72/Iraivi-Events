export const site = {
  name: "Iraivi Events",
  tagline: "Celebrations planned with care and devotion",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  locale: "en-IN",
  areaServed: ["Mayiladuthurai", "Thirukkadaiyur", "Tamil Nadu"],
} as const;
