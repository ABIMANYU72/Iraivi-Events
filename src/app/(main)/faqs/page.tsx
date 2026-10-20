import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { FaqGroups } from "@/components/zone1/FaqGroups";
import { Zone1Cta } from "@/components/zone1/Zone1Cta";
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
      <PageHero
        section="z1.faqs.hero"
        id="faqs-title"
        title={t(faqPage.title)}
        intro={t(faqPage.intro)}
        wave={false}
      />
      <FaqGroups
        section="z1.faqs.groups"
        label={t(faqPage.title)}
        groups={groups}
        variant="ivory"
      />
      <Zone1Cta
        section="z1.faqs.cta"
        heading={t(faqPage.cta.heading)}
        text={t(faqPage.cta.text)}
        source={faqPage.cta.source}
        eventTypeOptions={enquiryContent.eventTypeOptions.map((option) => t(option))}
        edge="ivory"
      />
    </>
  );
}
