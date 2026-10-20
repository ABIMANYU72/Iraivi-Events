import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildWeddingsLocalBusinessJsonLd } from "@/lib/jsonld/milestoneBusiness";
import { WeddingStageCards } from "@/components/weddings/WeddingStageCards";
import { WeddingsHero } from "@/components/weddings/WeddingsHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqTeaser } from "@/components/sections/FaqTeaser";
import { InfoBand } from "@/components/sections/InfoBand";
import { OtherServicesBlock } from "@/components/sections/OtherServicesBlock";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { TestimonialsStrip } from "@/components/sections/TestimonialsStrip";
import { WhyUs } from "@/components/sections/WhyUs";
import { WorksPreview } from "@/components/sections/WorksPreview";
import { telHref, whatsappHref } from "@/config/contact";
import { getCrossZone } from "@/config/crossZone";
import { WEDDINGS_BASE, weddings } from "@/config/weddings";
import { media } from "@/content/media";
import { weddingsEnquiry } from "@/content/weddings/enquiry";
import { weddingsServices } from "@/content/weddings/services";
import { weddingsFaqs } from "@/content/weddings/faqs";
import {
  weddingProcess,
  weddingServices,
  weddingStages,
  weddingsHome as home,
} from "@/content/weddings/home";
import { getConsentedWeddingsTestimonials } from "@/content/weddings/testimonials";
import { getWeddingsCaseStudies } from "@/lib/caseStudies";
import { toCaseStudyCard } from "@/lib/caseStudyCards";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";
import { zoneHref } from "@/lib/zoneHref";

export const metadata: Metadata = buildMetadata({
  absoluteTitle: home.seo.title,
  description: home.seo.description,
  path: WEDDINGS_BASE,
});

const stageMedia = {
  engagement: media.weddings.stage.engagement,
  wedding: media.weddings.stage.wedding,
  reception: media.weddings.stage.reception,
} as const;

export default function WeddingsHomePage() {
  const otherServices = getCrossZone("weddings").aboutBlock;
  const works = getWeddingsCaseStudies()
    .slice(0, 3)
    .map((study) => toCaseStudyCard(study, "weddings"));
  const testimonials = getConsentedWeddingsTestimonials().map((item) => ({
    quote: t(item.quote),
    author: t(item.author),
    context: item.context ? t(item.context) : undefined,
  }));
  const featuredFaqs = weddingsFaqs
    .filter((faq) => faq.featured)
    .map((faq) => ({ id: faq.id, question: t(faq.question), answer: t(faq.answer) }));

  return (
    <>
      <JsonLd data={buildWeddingsLocalBusinessJsonLd()} />
      <WeddingsHero
        eyebrow={t(home.hero.eyebrow)}
        title={t(home.hero.title)}
        subline={t(home.hero.subline)}
        call={{ label: t(home.hero.callLabel), href: telHref }}
        whatsapp={{
          label: t(home.hero.whatsappLabel),
          href: whatsappHref(weddings.whatsappMessage),
        }}
        enquiry={{ label: t(home.hero.enquiryLabel), href: "#enquiry" }}
        highlights={home.hero.highlights.map((item) => t(item))}
        media={media.weddings.hero}
      />
      <WeddingStageCards
        heading={t(home.stages.heading)}
        subheading={t(home.stages.subheading)}
        planLabel={t(home.stages.planButton)}
        detailsLabel={t(home.stages.detailsLabel)}
        cards={weddingStages.map((stage) => ({
          id: stage.id,
          title: t(stage.title),
          text: t(stage.text),
          eventType: t(stage.eventType),
          detailsHref: zoneHref("weddings", `/services#${stage.id}`),
          media: stageMedia[stage.id],
        }))}
      />
      <InfoBand
        section="z3.home.styles"
        id="styles-heading"
        divider="sprig"
        heading={t(home.styles.heading)}
        text={t(home.styles.text)}
        items={home.styles.items.map((item) => ({ title: t(item.title), text: t(item.text) }))}
        variant="ivory"
      />
      <ServiceGrid
        divider="sprig"
        heading={t(home.services.heading)}
        subheading={t(home.services.subheading)}
        variant="sandal"
        items={weddingServices.map((item) => ({
          icon: item.icon,
          title: t(item.title),
          text: t(item.text),
        }))}
      />
      <InfoBand
        section="z3.home.modes"
        id="modes-heading"
        divider="sprig"
        heading={t(home.modes.heading)}
        items={weddingsServices.modes.items.map((item) => ({
          title: t(item.title),
          text: t(item.text),
        }))}
        actions={[
          {
            label: t(home.modes.linkLabel),
            href: zoneHref("weddings", "/services"),
            variant: "secondary",
          },
        ]}
        variant="ivory"
      />
      <ProcessSteps
        divider="sprig"
        numberStyle="circle"
        heading={t(weddingProcess.heading)}
        variant="sandal"
        steps={weddingProcess.steps.map((step) => ({ title: t(step.title), text: t(step.text) }))}
      />
      <InfoBand
        section="z3.home.planning-notes"
        id="planning-notes-heading"
        divider="sprig"
        heading={t(home.planningNotes.heading)}
        notes={home.planningNotes.items.map((item) => t(item))}
        variant="ivory"
        narrow
      />
      <WhyUs
        divider="sprig"
        heading={t(home.whyUs.heading)}
        variant="sandal"
        items={home.whyUs.items.map((item) => ({
          icon: item.icon,
          title: t(item.title),
          text: t(item.text),
        }))}
      />
      <WorksPreview
        divider="sprig"
        heading={t(home.works.heading)}
        subheading={t(home.works.subheading)}
        linkLabel={t(home.works.linkLabel)}
        href={zoneHref("weddings", "/ourworks")}
        items={works}
        variant="ivory"
      />
      <TestimonialsStrip
        divider="sprig"
        heading={t(home.testimonials.heading)}
        items={testimonials}
        variant="sandal"
      />
      <FaqTeaser
        divider="sprig"
        heading={t(home.faqTeaser.heading)}
        linkLabel={t(home.faqTeaser.linkLabel)}
        href={zoneHref("weddings", "/faqs")}
        items={featuredFaqs}
        variant="ivory"
      />
      {otherServices ? (
        <OtherServicesBlock
          variant="secondary"
          heading={t(otherServices.heading)}
          text={otherServices.text ? t(otherServices.text) : undefined}
          buttonLabel={t(otherServices.buttonLabel)}
          href={otherServices.href}
        />
      ) : null}
      <CtaBand
        showGuestCount
        showVenueStatus
        showServiceInterest
        copy={weddingsEnquiry.copy}
        heading={t(home.cta.heading)}
        text={t(home.cta.text)}
        lead={t(home.cta.lead)}
        source={home.cta.source}
        eventTypeOptions={weddingsEnquiry.eventTypeOptions.map((option) => t(option))}
      />
    </>
  );
}
