import type { Faq } from "@/content/main/faqs";
import { t } from "@/lib/utils";

/** schema.org FAQPage built from the FAQ content, so page and structured data never drift. */
export function buildFaqJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: t(faq.question),
      acceptedAnswer: { "@type": "Answer", text: t(faq.answer) },
    })),
  };
}
