import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildWeddingsLocalBusinessJsonLd } from "@/lib/jsonld/milestoneBusiness";
import { WeddingStageCards } from "@/components/weddings/WeddingStageCards";
import { WeddingsHero } from "@/components/weddings/WeddingsHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqTeaser } from "@/components/sections/FaqTeaser";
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
      <ServiceGrid
        divider="sprig"
        heading={t(home.services.heading)}
        subheading={t(home.services.subheading)}
        variant="ivory"
        items={weddingServices.map((item) => ({
          icon: item.icon,
          title: t(item.title),
          text: t(item.text),
        }))}
      />
      <ProcessSteps
        divider="sprig"
        numberStyle="circle"
        heading={t(weddingProcess.heading)}
        variant="sandal"
        steps={weddingProcess.steps.map((step) => ({ title: t(step.title), text: t(step.text) }))}
      />
      <WhyUs
        divider="sprig"
        heading={t(home.whyUs.heading)}
        variant="ivory"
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
        variant="sandal"
      />
      <TestimonialsStrip
        divider="sprig"
        heading={t(home.testimonials.heading)}
        items={testimonials}
        variant="ivory"
      />
      <FaqTeaser
        divider="sprig"
        heading={t(home.faqTeaser.heading)}
        linkLabel={t(home.faqTeaser.linkLabel)}
        href={zoneHref("weddings", "/faqs")}
        items={featuredFaqs}
        variant="sandal"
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
        source={home.cta.source}
        eventTypeOptions={weddingsEnquiry.eventTypeOptions.map((option) => t(option))}
      />
    </>
  );
}
