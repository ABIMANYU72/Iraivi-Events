import { milestone } from "@/config/milestone";
import { site } from "@/config/site";
import type { MilestoneTestimonial } from "@/content/milestone/testimonials";
import { t } from "@/lib/utils";

/**
 * Review markup for the testimonials. It is OFF by default (ENABLE_REVIEW_SCHEMA): Google does not
 * show stars for a business's own testimonials, and marking them up can look manipulative.
 * No AggregateRating is ever produced. Returns null when disabled or when nothing qualifies.
 */
export function buildReviewJsonLd(
  testimonials: MilestoneTestimonial[],
  enabled: boolean = milestone.ENABLE_REVIEW_SCHEMA,
) {
  if (!enabled) return null;
  const consented = testimonials.filter((item) => item.consentGiven);
  if (consented.length === 0) return null;
  return consented.map((item) => ({
    "@context": "https://schema.org",
    "@type": "Review",
    reviewBody: t(item.quote),
    author: { "@type": "Person", name: t(item.author) },
    itemReviewed: { "@type": "LocalBusiness", name: site.name },
  }));
}
