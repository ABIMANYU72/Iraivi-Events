import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqList } from "@/components/sections/FaqList";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Section } from "@/components/ui/Section";
import { WEDDINGS_BASE } from "@/config/weddings";
import { weddingsEnquiry } from "@/content/weddings/enquiry";
import {
  weddingsFaqCategories,
  weddingsFaqPage as faqPage,
  weddingsFaqs,
} from "@/content/weddings/faqs";
import { buildFaqJsonLd } from "@/lib/jsonld/faq";
import { buildWeddingsBreadcrumb } from "@/lib/jsonld/weddingsBreadcrumb";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";
import { zoneHref } from "@/lib/zoneHref";

export const metadata: Metadata = buildMetadata({
  title: faqPage.seo.title,
  description: faqPage.seo.description,
  path: `${WEDDINGS_BASE}/faqs`,
});

export default function WeddingsFaqsPage() {
  const groups = weddingsFaqCategories.map((category) => ({
    id: category.id,
    label: t(category.label),
    items: weddingsFaqs
      .filter((faq) => faq.category === category.id)
      .map((faq) => ({
        id: faq.id,
        question: t(faq.question),
        answer: t(faq.answer),
        link: faq.link
          ? { label: t(faq.link.label), href: zoneHref(faq.link.zone, "/") }
          : undefined,
      })),
  }));

  return (
    <>
      <JsonLd
        data={[
          buildFaqJsonLd(weddingsFaqs),
          buildWeddingsBreadcrumb([{ name: faqPage.seo.title, path: `${WEDDINGS_BASE}/faqs` }]),
        ]}
      />
      <Section variant="ivory" labelledBy="faqs-title" narrow>
        <SectionHeader
          divider="sprig"
          id="faqs-title"
          level={1}
          heading={t(faqPage.title)}
          subheading={t(faqPage.intro)}
        />
        <FaqList groups={groups} />
      </Section>
      <CtaBand
        showGuestCount
        showVenueStatus
        showServiceInterest
        copy={weddingsEnquiry.copy}
        heading={t(faqPage.cta.heading)}
        text={t(faqPage.cta.text)}
        source={faqPage.cta.source}
        eventTypeOptions={weddingsEnquiry.eventTypeOptions.map((option) => t(option))}
      />
    </>
  );
}
