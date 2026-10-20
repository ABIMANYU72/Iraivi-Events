import { t, type LocalizedString } from "@/lib/utils";

type FaqLike = { question: LocalizedString; answer: LocalizedString; [key: string]: unknown };

/** schema.org FAQPage built from the FAQ content, so page and structured data never drift. */
export function buildFaqJsonLd(faqs: FaqLike[]) {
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
