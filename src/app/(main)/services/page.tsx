import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { ZoneCards } from "@/components/sections/ZoneCards";
import { ComparePanel } from "@/components/zone1/ComparePanel";
import { ProcessStepper } from "@/components/zone1/ProcessStepper";
import { Zone1Cta } from "@/components/zone1/Zone1Cta";
import { telHref, whatsappHref } from "@/config/contact";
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

/** Anchor id and illustration for each card, in the order they appear in the content file */
const CARD_META = [
  { id: "milestone", scene: "diya" },
  { id: "weddings", scene: "mandapam" },
] as const;

export default function ServicesPage() {
  const cards = services.cards.map((card, index) => ({
    id: CARD_META[index]?.id,
    scene: CARD_META[index]?.scene,
    title: t(card.title),
    text: t(card.text),
    list: card.list.map((item) => t(item)),
    bestFor: t(card.bestFor),
    buttonLabel: t(card.buttonLabel),
    href: card.href,
  }));

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd([{ name: t(services.title), path: "/services" }])} />
      <PageHero
        section="z1.services.hero"
        id="services-heading"
        title={t(services.title)}
        intro={t(services.intro)}
        chips={cards.flatMap((card) =>
          card.id ? [{ label: card.title, href: `#${card.id}` }] : [],
        )}
        wave
      />
      <ZoneCards
        id="services-cards"
        section="z1.services.cards"
        layout="feature"
        heading={t(services.title)}
        variant="sandal"
        cards={cards}
      />
      <ComparePanel
        section="z1.services.compare"
        id="compare-heading"
        heading={t(services.compare.heading)}
        left={t(services.compare.left)}
        right={t(services.compare.right)}
        footnote={t(services.compare.footer)}
        variant="ivory"
      />
      <ProcessStepper
        section="z1.services.process"
        id="process-heading"
        heading={t(home.process.heading)}
        variant="sandal"
        steps={home.process.steps.map((step) => ({ title: t(step.title), text: t(step.text) }))}
      />
      <Zone1Cta
        section="z1.services.cta"
        layout="centered"
        heading={t(services.cta.heading)}
        text={t(services.cta.text)}
        source={services.cta.source}
        eventTypeOptions={enquiryContent.eventTypeOptions.map((option) => t(option))}
        actions={[
          { label: t(home.hero.callLabel), href: telHref, variant: "primary" },
          { label: t(home.hero.whatsappLabel), href: whatsappHref(), variant: "whatsapp" },
        ]}
        edge="sandal"
      />
    </>
  );
}
