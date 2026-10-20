import type { Metadata } from "next";
import { ContactAside } from "@/components/milestone/ContactAside";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqList } from "@/components/sections/FaqList";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Section } from "@/components/ui/Section";
import { MILESTONE_BASE } from "@/config/milestone";
import { milestoneEnquiry } from "@/content/milestone/enquiry";
import {
  milestoneFaqCategories,
  milestoneFaqPage as faqPage,
  milestoneFaqs,
} from "@/content/milestone/faqs";
import { milestoneHome } from "@/content/milestone/home";
import { buildFaqJsonLd } from "@/lib/jsonld/faq";
import { buildMilestoneBreadcrumb } from "@/lib/jsonld/milestoneBreadcrumb";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: faqPage.seo.title,
  description: faqPage.seo.description,
  path: `${MILESTONE_BASE}/faqs`,
});

export default function MilestoneFaqsPage() {
  const groups = milestoneFaqCategories.map((category) => ({
    id: category.id,
    label: t(category.label),
    items: milestoneFaqs
      .filter((faq) => faq.category === category.id)
      .map((faq) => ({ id: faq.id, question: t(faq.question), answer: t(faq.answer) })),
  }));

  return (
    <>
      <JsonLd
        data={[
          buildFaqJsonLd(milestoneFaqs),
          buildMilestoneBreadcrumb([{ name: faqPage.seo.title, path: `${MILESTONE_BASE}/faqs` }]),
        ]}
      />
      <Section variant="ivory" labelledBy="faqs-title" narrow>
        <SectionHeader
          id="faqs-title"
          level={1}
          ornament
          heading={t(faqPage.title)}
          subheading={t(faqPage.intro)}
        />
        <FaqList groups={groups} />
      </Section>
      <CtaBand
        ornament
        showGuestCount
        copy={milestoneEnquiry.copy}
        heading={t(faqPage.cta.heading)}
        text={t(faqPage.cta.text)}
        source={faqPage.cta.source}
        eventTypeOptions={milestoneEnquiry.eventTypeOptions.map((option) => t(option))}
        aside={
          <ContactAside
            image={{
              file: milestoneHome.contact.image.file,
              alt: t(milestoneHome.contact.image.alt),
            }}
          />
        }
      />
    </>
  );
}
