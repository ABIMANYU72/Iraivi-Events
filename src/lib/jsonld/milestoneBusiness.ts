import { contact } from "@/config/contact";
import { MILESTONE_BASE } from "@/config/milestone";
import { WEDDINGS_BASE } from "@/config/weddings";
import { site } from "@/config/site";
import { absoluteUrl } from "@/lib/seo";

/**
 * LocalBusiness for Zone 2 with the real street address. Deliberately has no opening hours (not
 * published) and no AggregateRating (no verifiable review count).
 */
function buildZoneLocalBusinessJsonLd(base: string, areaServed: string[]) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.name,
    url: absoluteUrl(base),
    telephone: contact.phoneTel,
    address: {
      "@type": "PostalAddress",
      streetAddress: "159-A, Pattamangala Street, Next to TRENDS",
      addressLocality: "Mayiladuthurai",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    areaServed,
    sameAs: contact.social.map((item) => item.href),
  };
}

export function buildMilestoneLocalBusinessJsonLd() {
  return buildZoneLocalBusinessJsonLd(MILESTONE_BASE, ["Thirukkadaiyur", "Mayiladuthurai"]);
}

/** Zone 3: same real address, phone and social links; no hours, no rating. */
export function buildWeddingsLocalBusinessJsonLd() {
  return buildZoneLocalBusinessJsonLd(WEDDINGS_BASE, ["Mayiladuthurai", "Thirukkadaiyur"]);
}
