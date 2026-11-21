import { enquiryHref } from "@/config/navigation";
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildWeddingsLocalBusinessJsonLd } from "@/lib/jsonld/milestoneBusiness";
import { CelebrationArches, type ArchStory } from "@/components/weddings/CelebrationArches";
import { ServiceRibbon } from "@/components/weddings/ServiceRibbon";
import { ModesBand } from "@/components/weddings/ModesBand";
import { PlanningNotes } from "@/components/weddings/PlanningNotes";
import { StylePills } from "@/components/weddings/StylePills";
import { WeddingProcess } from "@/components/weddings/WeddingProcess";
import { WeddingStageCards } from "@/components/weddings/WeddingStageCards";
import { WeddingsHero } from "@/components/weddings/WeddingsHero";
import { FaqTeaser } from "@/components/sections/FaqTeaser";
import { OtherServicesBlock } from "@/components/sections/OtherServicesBlock";
import { WhyUs } from "@/components/sections/WhyUs";
import { SprigMark } from "@/components/ui/ornaments/SprigMark";
import { QuoteSlider } from "@/components/zone1/QuoteSlider";
import { getCrossZone } from "@/config/crossZone";
import { WEDDINGS_BASE } from "@/config/weddings";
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
import {
  getWeddingCelebrationImages,
  weddingCelebrations,
  weddingCelebrationsPage as celebrationsPage,
} from "@/content/weddings/celebrations";
import { getConsentedWeddingsTestimonials } from "@/content/weddings/testimonials";
import { buildMetadata } from "@/lib/seo";
import { enquiryQueryHref } from "@/lib/enquiryQuery";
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
  // The home page lists the same celebrations as the Celebrations page
  const works: ArchStory[] = weddingCelebrations.flatMap((celebration) => {
    const images = getWeddingCelebrationImages(celebration.id);
    if (!images) return [];
    return [
      {
        href: `${zoneHref("weddings", "/ourworks")}#${celebration.id}`,
        title: t(celebration.label),
        eventType: t(celebration.eventType),
        summary: t(celebration.summary),
        image: images.couple,
        alt: `${t(celebration.label)}: ${t(celebrationsPage.coupleAlt)}`,
        readLabel: t(celebrationsPage.readLabel),
      },
    ];
  });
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
        highlights={home.hero.highlights.map((item) => t(item))}
        media={media.weddings.hero}
        enquiry={{ label: t(home.hero.cta), href: enquiryHref("weddings") }}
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
          planHref: enquiryQueryHref("weddings", { event: stage.id }),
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
      <ServiceRibbon
        section="z3.home.services"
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
      <CelebrationArches
        section="z3.home.works"
        heading={t(home.works.heading)}
        subheading={t(home.works.subheading)}
        stories={works}
        linkLabel={t(home.works.linkLabel)}
        href={zoneHref("weddings", "/ourworks")}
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
        layout="stacked"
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
    </>
  );
}
