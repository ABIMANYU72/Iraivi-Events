import { enquiryHref } from "@/config/navigation";
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { FaqTeaser } from "@/components/sections/FaqTeaser";
import { Hero } from "@/components/sections/Hero";
import { PhraseStrip } from "@/components/sections/PhraseStrip";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { WhyUs } from "@/components/sections/WhyUs";
import { ZoneCards, type ZoneScene } from "@/components/sections/ZoneCards";
import { ApproachBlock } from "@/components/zone1/ApproachBlock";
import { CelebrationSpotlight, type SpotlightItem } from "@/components/zone1/CelebrationSpotlight";
import { ProcessTimeline } from "@/components/zone1/ProcessTimeline";
import { QuoteSlider } from "@/components/zone1/QuoteSlider";
import { ourWorks } from "@/content/main/ourworks";
import {
  celebrations,
  celebrationsPage as milestonePage,
  getCelebrationImages,
} from "@/content/milestone/celebrations";
import {
  getWeddingCelebrationImages,
  weddingCelebrations,
  weddingCelebrationsPage as weddingsPage,
} from "@/content/weddings/celebrations";
import { faqs } from "@/content/main/faqs";
import { home } from "@/content/main/home";
import { layoutContent } from "@/content/main/layout";
import { media } from "@/content/media";
import { buildLocalBusinessJsonLd } from "@/lib/jsonld/localBusiness";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  path: "/",
  title: undefined,
  description: home.seo.description,
});

/** Which small illustration each zone card gets (the card data carries only copy). */
const SCENES: Record<string, ZoneScene> = {
  "/60th-wedding-thirukadaiyur": "diya",
  "/weddings": "mandapam",
};

export default function HomePage() {
  // The same celebrations as the Celebrations page: Milestone weddings first, then Weddings
  const works: SpotlightItem[] = [
    ...celebrations.map((item) => ({
      item,
      page: milestonePage,
      images: getCelebrationImages(item.id),
      eventType: t(ourWorks.filters.milestone),
    })),
    ...weddingCelebrations.map((item) => ({
      item,
      page: weddingsPage,
      images: getWeddingCelebrationImages(item.id),
      eventType: t(item.eventType),
    })),
  ].flatMap(({ item, page, images, eventType }) =>
    images
      ? [
          {
            id: item.id,
            href: `/ourworks#${item.id}`,
            title: t(item.label),
            eyebrow: eventType,
            summary: t(item.summary),
            image: images.couple,
            alt: `${t(item.label)}: ${t(page.coupleAlt)}`,
          },
        ]
      : [],
  );
  const featuredFaqs = faqs
    .filter((faq) => faq.featured)
    .map((faq) => ({ id: faq.id, question: t(faq.question), answer: t(faq.answer) }));
  const testimonials = home.testimonials.items.map((item) => ({
    quote: t(item.quote),
    author: t(item.author),
    context: item.context ? t(item.context) : undefined,
  }));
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
      <JsonLd data={buildLocalBusinessJsonLd()} />
      <Hero
        eyebrow={t(home.hero.eyebrow)}
        title={t(home.hero.title)}
        subline={t(home.hero.subline)}
        highlights={home.hero.highlights.map((item) => t(item))}
        media={media.hero}
        enquiry={{ label: t(home.hero.cta), href: enquiryHref("main") }}
      />
      <PhraseStrip section="z1.home.promise" phrases={home.promise.phrases.map((p) => t(p))} />
      <ZoneCards
        id="zones-heading"
        section="z1.home.zones"
        layout="arch"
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
          scene: SCENES[card.href],
        }))}
      />
      <ApproachBlock
        section="z1.home.approach"
        id="approach-heading"
        heading={t(home.approach.heading)}
        text={t(home.approach.text)}
        notes={home.approach.notes.map((note) => t(note))}
      />
      <ProcessTimeline
        section="z1.home.process"
        id="process-heading"
        heading={t(home.process.heading)}
        variant="ivory"
        steps={home.process.steps.map((step) => ({ title: t(step.title), text: t(step.text) }))}
      />
      <WhyUs
        section="z1.home.why"
        layout="arch"
        heading={t(home.whyUs.heading)}
        variant="sandal"
        items={home.whyUs.items.map((item) => ({
          icon: item.icon,
          title: t(item.title),
          text: t(item.text),
        }))}
      />
      <ServiceGrid
        id="cares-heading"
        section="z1.home.cares"
        layout="bento"
        heading={t(home.cares.heading)}
        subheading={t(home.cares.subheading)}
        variant="ivory"
        items={home.cares.items.map((item) => ({
          icon: item.icon,
          title: t(item.title),
          text: t(item.text),
        }))}
      />
      <CelebrationSpotlight
        section="z1.home.works"
        heading={t(home.works.heading)}
        subheading={t(home.works.subheading)}
        items={works}
        readLabel={t(milestonePage.readLabel)}
        linkLabel={t(home.works.linkLabel)}
        href={home.works.href}
        labels={carouselLabels}
        variant="sandal"
      />
      <QuoteSlider
        section="z1.home.testimonials"
        heading={t(home.testimonials.heading)}
        items={testimonials}
        labels={carouselLabels}
        variant="ivory"
      />
      <FaqTeaser
        section="z1.home.faq"
        layout="split"
        heading={t(home.faqTeaser.heading)}
        linkLabel={t(home.faqTeaser.linkLabel)}
        href={home.faqTeaser.href}
        items={featuredFaqs}
        variant={testimonials.length > 0 ? "sandal" : "ivory"}
      />
    </>
  );
}
