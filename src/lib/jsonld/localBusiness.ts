import { contact } from "@/config/contact";
import { site } from "@/config/site";
import { absoluteUrl } from "@/lib/seo";

const DAY_ABBREVIATIONS: Record<string, string> = {
  Monday: "Mo",
  Tuesday: "Tu",
  Wednesday: "We",
  Thursday: "Th",
  Friday: "Fr",
  Saturday: "Sa",
  Sunday: "Su",
};

/** schema.org openingHours string, for example "Mo-Su 09:00-20:00". */
export function formatOpeningHours(spec: {
  dayOfWeek: readonly string[];
  opens: string;
  closes: string;
}): string {
  const abbreviations = spec.dayOfWeek.map((day) => DAY_ABBREVIATIONS[day] ?? day);
  const first = abbreviations[0];
  const last = abbreviations[abbreviations.length - 1];
  const days = abbreviations.length > 1 ? `${first}-${last}` : (first ?? "");
  return `${days} ${spec.opens}-${spec.closes}`;
}

export function buildLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.name,
    url: absoluteUrl("/"),
    telephone: contact.phoneTel,
    email: contact.email,
    areaServed: [...site.areaServed],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Thirukkadaiyur",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    openingHours: formatOpeningHours(contact.openingHoursSpec),
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [...contact.openingHoursSpec.dayOfWeek],
      opens: contact.openingHoursSpec.opens,
      closes: contact.openingHoursSpec.closes,
    },
  };
}
