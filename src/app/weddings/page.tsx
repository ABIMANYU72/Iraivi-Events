import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildWeddingsLocalBusinessJsonLd } from "@/lib/jsonld/milestoneBusiness";
import { ModesBand } from "@/components/weddings/ModesBand";
import { PlanningNotes } from "@/components/weddings/PlanningNotes";
import { StylePills } from "@/components/weddings/StylePills";
import { WeddingProcess } from "@/components/weddings/WeddingProcess";
import { WeddingStageCards } from "@/components/weddings/WeddingStageCards";
import { WeddingsCta } from "@/components/weddings/WeddingsCta";
import { WeddingsHero } from "@/components/weddings/WeddingsHero";
import { FaqTeaser } from "@/components/sections/FaqTeaser";
import { OtherServicesBlock } from "@/components/sections/OtherServicesBlock";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { WhyUs } from "@/components/sections/WhyUs";
import { SprigMark } from "@/components/ui/ornaments/SprigMark";
import { HomeWorks } from "@/components/zone1/HomeWorks";
import { QuoteSlider } from "@/components/zone1/QuoteSlider";
import { telHref, whatsappHref } from "@/config/contact";
import { getCrossZone } from "@/config/crossZone";
import { WEDDINGS_BASE, weddings } from "@/config/weddings";
import { layoutContent } from "@/content/main/layout";
import { media } from "@/content/media";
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
import { toCaseStudyCard, withScenes } from "@/lib/caseStudyCards";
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
  const works = withScenes(
    getWeddingsCaseStudies()
      .slice(0, 3)
      .map((study) => toCaseStudyCard(study, "weddings")),
  );
  const testimonials = getConsentedWeddingsTestimonials().map((item) => ({
    quote: t(item.quote),
    author: t(item.author),
    context: item.context ? t(item.context) : undefined,
  }));
  const featuredFaqs = weddingsFaqs
    .filter((faq) => faq.featured)
    .map((faq) => ({ id: faq.id, question: t(faq.question), answer: t(faq.answer) }));
  const carousel = layoutContent.carousel;
  const carouselLabels = {
    previous: t(carousel.previous),
    next: t(carousel.next),
    pause: t(carousel.pause),
    play: t(carousel.play),
    goTo: t(carousel.goTo),
  };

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
      <StylePills
        section="z3.home.styles"
        id="styles-heading"
        heading={t(home.styles.heading)}
        text={t(home.styles.text)}
        items={home.styles.items.map((item) => ({ title: t(item.title), text: t(item.text) }))}
        variant="ivory"
      />
      <ServiceGrid
        section="z3.home.services"
        layout="bento"
        diagonal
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
      <ModesBand
        section="z3.home.modes"
        id="modes-heading"
        heading={t(home.modes.heading)}
        items={weddingsServices.modes.items.map((item) => ({
          title: t(item.title),
          text: t(item.text),
        }))}
        action={{ label: t(home.modes.linkLabel), href: zoneHref("weddings", "/services") }}
        above="sandal"
        below="ivory"
      />
      <WeddingProcess
        section="z3.home.process"
        heading={t(weddingProcess.heading)}
        variant="ivory"
        steps={weddingProcess.steps.map((step) => ({ title: t(step.title), text: t(step.text) }))}
      />
      <PlanningNotes
        section="z3.home.planning-notes"
        id="planning-notes-heading"
        heading={t(home.planningNotes.heading)}
        items={home.planningNotes.items.map((item) => t(item))}
        variant="sandal"
      />
      <WhyUs
        section="z3.home.why"
        layout="numbered"
        divider="sprig"
        heading={t(home.whyUs.heading)}
        variant="ivory"
        items={home.whyUs.items.map((item) => ({
          icon: item.icon,
          title: t(item.title),
          text: t(item.text),
        }))}
      />
      <HomeWorks
        section="z3.home.works"
        frame="arch"
        divider="sprig"
        heading={t(home.works.heading)}
        subheading={t(home.works.subheading)}
        linkLabel={t(home.works.linkLabel)}
        href={zoneHref("weddings", "/ourworks")}
        items={works}
        carouselLabels={carouselLabels}
        variant="sandal"
      />
      <QuoteSlider
        section="z3.home.testimonials"
        heading={t(home.testimonials.heading)}
        items={testimonials}
        labels={carouselLabels}
        variant="ivory"
      />
      <FaqTeaser
        section="z3.home.faq"
        layout="split"
        icon={<SprigMark size={48} />}
        divider="sprig"
        heading={t(home.faqTeaser.heading)}
        linkLabel={t(home.faqTeaser.linkLabel)}
        href={zoneHref("weddings", "/faqs")}
        items={featuredFaqs}
        variant={testimonials.length > 0 ? "sandal" : "ivory"}
      />
      {otherServices ? (
        <OtherServicesBlock
          section="z3.home.other"
          banner
          variant="sandal"
          heading={t(otherServices.heading)}
          text={otherServices.text ? t(otherServices.text) : undefined}
          buttonLabel={t(otherServices.buttonLabel)}
          href={otherServices.href}
        />
      ) : null}
      <WeddingsCta
        section="z3.home.cta"
        heading={t(home.cta.heading)}
        text={t(home.cta.text)}
        lead={t(home.cta.lead)}
        source={home.cta.source}
      />
    </>
  );
}
