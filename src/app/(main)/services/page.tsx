import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/sections/CtaBand";
import { InfoBand } from "@/components/sections/InfoBand";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ZoneCards } from "@/components/sections/ZoneCards";
import { enquiryContent } from "@/content/main/enquiry";
import { home } from "@/content/main/home";
import { services } from "@/content/main/services";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld/breadcrumb";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: services.seo.title,
  description: services.seo.description,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd([{ name: t(services.title), path: "/services" }])} />
      <ZoneCards
        id="services-heading"
        headingLevel={1}
        heading={t(services.title)}
        subheading={t(services.intro)}
        variant="sandal"
        cards={services.cards.map((card) => ({
          title: t(card.title),
          text: t(card.text),
          list: card.list.map((item) => t(item)),
          bestFor: t(card.bestFor),
          buttonLabel: t(card.buttonLabel),
          href: card.href,
        }))}
      />
      <InfoBand
        section="z1.services.compare"
        id="compare-heading"
        heading={t(services.compare.heading)}
        notes={[t(services.compare.left), t(services.compare.right)]}
        footnote={t(services.compare.footer)}
        variant="ivory"
        narrow
      />
      <ProcessSteps
        heading={t(home.process.heading)}
        variant="sandal"
        steps={home.process.steps.map((step) => ({ title: t(step.title), text: t(step.text) }))}
      />
      <CtaBand
        heading={t(services.cta.heading)}
        text={t(services.cta.text)}
        source={services.cta.source}
        eventTypeOptions={enquiryContent.eventTypeOptions.map((option) => t(option))}
      />
    </>
  );
}
