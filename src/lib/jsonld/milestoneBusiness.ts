import { contact } from "@/config/contact";
import { MILESTONE_BASE } from "@/config/milestone";
import { site } from "@/config/site";
import { absoluteUrl } from "@/lib/seo";

/**
 * LocalBusiness for Zone 2 with the real street address. Deliberately has no opening hours (not
 * published) and no AggregateRating (no verifiable review count).
 */
export function buildMilestoneLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.name,
    url: absoluteUrl(MILESTONE_BASE),
    telephone: contact.phoneTel,
    address: {
      "@type": "PostalAddress",
      streetAddress: "159-A, Pattamangala Street, Next to TRENDS",
      addressLocality: "Mayiladuthurai",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    areaServed: ["Thirukkadaiyur", "Mayiladuthurai"],
    sameAs: contact.social.map((item) => item.href),
  };
}
