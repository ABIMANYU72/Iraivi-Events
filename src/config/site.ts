export const site = {
  name: "Iraivi Events",
  tagline: "Celebrations planned with care and devotion",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.NODE_ENV === "production" ? "https://iraivievents.in" : "http://localhost:3000"),
  locale: "en-IN",
  areaServed: ["Mayiladuthurai", "Thirukadaiyur", "Tamil Nadu"],
} as const;
