import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqTeaser } from "@/components/sections/FaqTeaser";
import { Hero } from "@/components/sections/Hero";
import { InfoBand } from "@/components/sections/InfoBand";
import { PhraseStrip } from "@/components/sections/PhraseStrip";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { TestimonialsStrip } from "@/components/sections/TestimonialsStrip";
import { WhyUs } from "@/components/sections/WhyUs";
import { WorksPreview } from "@/components/sections/WorksPreview";
import { ZoneCards } from "@/components/sections/ZoneCards";
import { telHref, whatsappHref } from "@/config/contact";
import { enquiryContent } from "@/content/main/enquiry";
import { faqs } from "@/content/main/faqs";
import { home } from "@/content/main/home";
import { media } from "@/content/media";
import { buildLocalBusinessJsonLd } from "@/lib/jsonld/localBusiness";
import { getVisibleCaseStudies } from "@/lib/caseStudies";
import { toCaseStudyCard } from "@/lib/caseStudyCards";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  path: "/",
  title: undefined,
  description: home.seo.description,
});

export default function HomePage() {
  const eventTypeOptions = enquiryContent.eventTypeOptions.map((option) => t(option));
  const works = getVisibleCaseStudies()
    .slice(0, 3)
    .map((study) => toCaseStudyCard(study));
  const featuredFaqs = faqs
    .filter((faq) => faq.featured)
    .map((faq) => ({ id: faq.id, question: t(faq.question), answer: t(faq.answer) }));

  return (
    <>
      <JsonLd data={buildLocalBusinessJsonLd()} />
      <Hero
        eyebrow={t(home.hero.eyebrow)}
        title={t(home.hero.title)}
        subline={t(home.hero.subline)}
        call={{ label: t(home.hero.callLabel), href: telHref }}
        whatsapp={{ label: t(home.hero.whatsappLabel), href: whatsappHref() }}
        enquiry={{ label: t(home.hero.enquiryLabel), href: "#enquiry" }}
        highlights={home.hero.highlights.map((item) => t(item))}
        media={media.hero}
      />
      <PhraseStrip section="z1.home.promise" phrases={home.promise.phrases.map((p) => t(p))} />
      <ZoneCards
        id="zones-heading"
        heading={t(home.zones.heading)}
        subheading={t(home.zones.subheading)}
        variant="sandal"
        cards={home.zones.cards.map((card) => ({
          title: t(card.title),
          tag: t(card.tag),
          text: t(card.text),
          list: card.list.map((item) => t(item)),
          buttonLabel: t(card.buttonLabel),
          href: card.href,
        }))}
      />
      <InfoBand
        section="z1.home.approach"
        id="approach-heading"
        heading={t(home.approach.heading)}
        text={t(home.approach.text)}
        notes={home.approach.notes.map((note) => t(note))}
        variant="ivory"
      />
      <ProcessSteps
        heading={t(home.process.heading)}
        variant="sandal"
        steps={home.process.steps.map((step) => ({ title: t(step.title), text: t(step.text) }))}
      />
      <WhyUs
        heading={t(home.whyUs.heading)}
        variant="ivory"
        items={home.whyUs.items.map((item) => ({
          icon: item.icon,
          title: t(item.title),
          text: t(item.text),
        }))}
      />
      <ServiceGrid
        id="cares-heading"
        heading={t(home.cares.heading)}
        subheading={t(home.cares.subheading)}
        variant="sandal"
        items={home.cares.items.map((item) => ({
          icon: item.icon,
          title: t(item.title),
          text: t(item.text),
        }))}
      />
      <WorksPreview
        heading={t(home.works.heading)}
        subheading={t(home.works.subheading)}
        linkLabel={t(home.works.linkLabel)}
        href={home.works.href}
        items={works}
        variant="ivory"
      />
      <TestimonialsStrip
        heading={t(home.testimonials.heading)}
        variant="sandal"
        items={home.testimonials.items.map((item) => ({
          quote: t(item.quote),
          author: t(item.author),
          context: item.context ? t(item.context) : undefined,
        }))}
      />
      <FaqTeaser
        heading={t(home.faqTeaser.heading)}
        linkLabel={t(home.faqTeaser.linkLabel)}
        href={home.faqTeaser.href}
        items={featuredFaqs}
        variant="ivory"
      />
      <CtaBand
        heading={t(home.cta.heading)}
        text={t(home.cta.text)}
        sideNote={t(home.cta.sideNote)}
        source={home.cta.source}
        eventTypeOptions={eventTypeOptions}
      />
    </>
  );
}
