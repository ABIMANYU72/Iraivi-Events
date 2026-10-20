import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqList } from "@/components/sections/FaqList";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Section } from "@/components/ui/Section";
import { enquiryContent } from "@/content/main/enquiry";
import { faqCategories, faqPage, faqs } from "@/content/main/faqs";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld/breadcrumb";
import { buildFaqJsonLd } from "@/lib/jsonld/faq";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: faqPage.seo.title,
  description: faqPage.seo.description,
  path: "/faqs",
});

export default function FaqsPage() {
  const groups = faqCategories.map((category) => ({
    id: category.id,
    label: t(category.label),
    items: faqs
      .filter((faq) => faq.category === category.id)
      .map((faq) => ({ id: faq.id, question: t(faq.question), answer: t(faq.answer) })),
  }));

  return (
    <>
      <JsonLd
        data={[
          buildFaqJsonLd(faqs),
          buildBreadcrumbJsonLd([{ name: faqPage.seo.title, path: "/faqs" }]),
        ]}
      />
      <Section variant="ivory" labelledBy="faqs-title" narrow>
        <SectionHeader
          id="faqs-title"
          level={1}
          heading={t(faqPage.title)}
          subheading={t(faqPage.intro)}
        />
        <FaqList groups={groups} />
      </Section>
      <CtaBand
        heading={t(faqPage.cta.heading)}
        text={t(faqPage.cta.text)}
        source={faqPage.cta.source}
        eventTypeOptions={enquiryContent.eventTypeOptions.map((option) => t(option))}
      />
    </>
  );
}
