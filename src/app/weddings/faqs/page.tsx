import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { WeddingsCta } from "@/components/weddings/WeddingsCta";
import { SPRIG_ICONS } from "@/components/zone1/FaqCategoryNav";
import { FaqGroups } from "@/components/zone1/FaqGroups";
import { WEDDINGS_BASE } from "@/config/weddings";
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
      <PageHero
        section="z3.faqs.hero"
        id="faqs-title"
        title={t(faqPage.title)}
        intro={t(faqPage.intro)}
        decor="garland"
      />
      <FaqGroups
        section="z3.faqs.groups"
        label={t(faqPage.title)}
        groups={groups}
        icons={SPRIG_ICONS}
        variant="ivory"
      />
      <WeddingsCta
        section="z3.faqs.cta"
        heading={t(faqPage.cta.heading)}
        text={t(faqPage.cta.text)}
        source={faqPage.cta.source}
      />
    </>
  );
}
