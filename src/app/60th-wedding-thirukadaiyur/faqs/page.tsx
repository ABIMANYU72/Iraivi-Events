import type { Metadata } from "next";
import { GopuramSkyline } from "@/components/graphics/GopuramSkyline";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { DEVOTIONAL_ICONS } from "@/components/zone1/FaqCategoryNav";
import { FaqGroups } from "@/components/zone1/FaqGroups";
import { MILESTONE_BASE } from "@/config/milestone";
import {
  milestoneFaqCategories,
  milestoneFaqPage as faqPage,
  milestoneFaqs,
} from "@/content/milestone/faqs";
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
      <PageHero
        section="z2.faqs.hero"
        id="faqs-title"
        title={t(faqPage.title)}
        intro={t(faqPage.intro)}
        decor="kolam"
        strip={
          <div aria-hidden="true">
            <GopuramSkyline layer={2} />
          </div>
        }
      />
      <FaqGroups
        section="z2.faqs.groups"
        label={t(faqPage.title)}
        groups={groups}
        icons={DEVOTIONAL_ICONS}
        variant="ivory"
      />
    </>
  );
}
