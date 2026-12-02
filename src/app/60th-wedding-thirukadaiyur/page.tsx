import { enquiryHref } from "@/config/navigation";
import type { Metadata } from "next";
import { TempleBell } from "@/components/graphics/TempleBell";
import { ArrangementOptions } from "@/components/milestone/ArrangementOptions";
import { CeremonyCards } from "@/components/milestone/CeremonyCards";
import { DiyaProcess } from "@/components/milestone/DiyaProcess";
import { DistanceRoute } from "@/components/milestone/DistanceRoute";
import { MilestoneCompare, type CompareGroup } from "@/components/milestone/MilestoneCompare";
import { MilestoneHero } from "@/components/milestone/MilestoneHero";
import { MomentsStrip, type Moment } from "@/components/milestone/MomentsStrip";
import { TrustBlock } from "@/components/milestone/TrustBlock";
import { FaqTeaser } from "@/components/sections/FaqTeaser";
import { WhyUs } from "@/components/sections/WhyUs";
import { JsonLd } from "@/components/seo/JsonLd";
import { ManifestPicture } from "@/components/ui/ManifestPicture";
import { QuoteSlider } from "@/components/zone1/QuoteSlider";
import { telHref, whatsappHref } from "@/config/contact";
import { MILESTONE_BASE, milestone } from "@/config/milestone";
import {
  celebrations,
  celebrationsPage,
  getCelebrationImages,
} from "@/content/milestone/celebrations";
import { layoutContent } from "@/content/main/layout";
import { milestoneFaqs } from "@/content/milestone/faqs";
import {
  basicGallery,
  galleryAltPrefix,
  premiumGallery,
  type GalleryEntry,
  type GalleryLevel,
} from "@/content/milestone/gallery";
import {
  ceremonyCustomsNote,
  milestoneAbout,
  milestoneCeremonies,
  milestoneCompare,
  milestoneDistance,
  milestoneHome,
  milestoneMoments,
  milestoneProcess,
  milestoneWhyUs,
} from "@/content/milestone/home";
import { testimonialsCopy } from "@/content/milestone/testimonial-copy";
import { getVisibleTestimonials } from "@/lib/media/testimonials";
import { buildMilestoneLocalBusinessJsonLd } from "@/lib/jsonld/milestoneBusiness";
import { buildReviewJsonLd } from "@/lib/jsonld/milestoneReviews";
import { hasManifestImage } from "@/lib/milestoneImages";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";
import { zoneHref } from "@/lib/zoneHref";

const home = milestoneHome;

/** Every Celebrations photo (the slideshow pictures of each function), captioned with its function. */
function getMoments(): Moment[] {
  return celebrations.flatMap((celebration) => {
    const label = t(celebration.label);
    const images = getCelebrationImages(celebration.id);
    return (images?.slides ?? []).map((slide) => ({
      src: slide.src,
      width: slide.width,
      height: slide.height,
      alt: `${label}: ${t(celebrationsPage.momentAlt)}`,
    }));
  });
}

/** The photos of a gallery level, picked by the captions in the content file (the captions themselves are not shown). */
function getCompareGroup(
  group: typeof milestoneCompare.basic | typeof milestoneCompare.premium,
  level: GalleryLevel,
  entries: GalleryEntry[],
): CompareGroup {
  const chips = group.chips.map((chip) => ({ label: t(chip) }));
  const thumbs = chips.flatMap((chip) => {
    const entry = entries.find((item) => t(item.caption) === chip.label);
    return entry && hasManifestImage(entry.file)
      ? [{ file: entry.file, alt: `${t(galleryAltPrefix[level])}: ${chip.label}` }]
      : [];
  });
  return {
    id: group.id,
    title: t(group.title),
    thumbs: thumbs.slice(0, 9),
    buttonLabel: t(group.buttonLabel),
    href: zoneHref("milestone", group.path),
    featured: level === "premium",
  };
}

export const metadata: Metadata = buildMetadata({
  absoluteTitle: home.seo.title,
  description: home.seo.description,
  path: MILESTONE_BASE,
});

export default function MilestoneHomePage() {
  const featuredFaqs = milestoneFaqs
    .filter((faq) => faq.featured)
    .map((faq) => ({ id: faq.id, question: t(faq.question), answer: t(faq.answer) }));
  const testimonials = getVisibleTestimonials({ zone: "milestone" });
  const reviewJsonLd = buildReviewJsonLd(testimonials);
  const stats = milestone.stats.map((stat) => ({ ...stat }));
  const carousel = layoutContent.carousel;

  return (
    <>
      <JsonLd data={buildMilestoneLocalBusinessJsonLd()} />
      {reviewJsonLd ? <JsonLd data={reviewJsonLd} /> : null}
      <MilestoneHero
        eyebrow={t(home.hero.eyebrow)}
        title={t(home.hero.title)}
        subline={t(home.hero.subline)}
        ratingText={milestone.SHOW_GOOGLE_RATING ? milestone.googleRatingText : undefined}
        reassurance={home.hero.reassurance.map((line) => t(line))}
        image={{ file: home.hero.image.file, alt: t(home.hero.image.alt) }}
        enquiry={{ label: t(home.hero.cta), href: enquiryHref("milestone") }}
      />
      <TrustBlock
        heading={t(milestoneAbout.heading)}
        tagline={t(milestoneAbout.tagline)}
        points={milestoneAbout.points.map((point) => ({
          title: t(point.title),
          text: t(point.text),
        }))}
        call={{ label: t(milestoneAbout.callLink), href: telHref }}
        image={{ file: home.trust.image.file, alt: t(home.trust.image.alt) }}
        stats={stats}
        showStats={milestone.SHOW_TRUST_STATS}
      />
      <CeremonyCards
        heading={t(home.ceremonies.heading)}
        subheading={t(home.ceremonies.subheading)}
        linkLabel={t(home.ceremonies.linkLabel)}
        note={t(ceremonyCustomsNote)}
        cards={milestoneCeremonies.map((ceremony) => ({
          id: ceremony.id,
          title: t(ceremony.title),
          tag: t(ceremony.tag),
          text: t(ceremony.text),
          href: zoneHref("milestone", `/services#${ceremony.id}`),
        }))}
      />
      <MomentsStrip
        heading={t(milestoneMoments.heading)}
        subheading={t(milestoneMoments.subheading)}
        linkLabel={t(milestoneMoments.linkLabel)}
        href={zoneHref("milestone", "/ourworks")}
        moments={getMoments()}
        variant="ivory"
      />
      <DiyaProcess
        section="z2.home.process"
        heading={t(milestoneProcess.heading)}
        subheading={t(milestoneProcess.subheading)}
        variant="sandal"
        steps={milestoneProcess.steps.map((step) => ({
          title: t(step.title),
          text: t(step.text),
          image: (
            <ManifestPicture
              name={step.image.file}
              alt={t(step.image.alt)}
              sizes="(min-width: 48rem) 30vw, 100vw"
            />
          ),
        }))}
      />
      <ArrangementOptions section="z2.home.arrangements" variant="ivory" />
      <MilestoneCompare
        section="z2.home.compare"
        id="compare-heading"
        heading={t(milestoneCompare.heading)}
        groups={[
          getCompareGroup(milestoneCompare.basic, "basic", basicGallery),
          getCompareGroup(milestoneCompare.premium, "premium", premiumGallery),
        ]}
        footnote={t(milestoneCompare.footnote)}
        variant="sandal"
      />
      <QuoteSlider
        section="z2.home.testimonials"
        heading={t(testimonialsCopy.heading)}
        subheading={t(testimonialsCopy.subheading)}
        ornament
        transition="slide"
        variant="sandal"
        labels={{
          previous: t(carousel.previous),
          next: t(carousel.next),
          pause: t(carousel.pause),
          play: t(carousel.play),
        }}
        items={testimonials.map((item) => ({
          quote: t(item.quote),
          author: t(item.name),
          photo: (
            <ManifestPicture image={item.photo} alt={t(testimonialsCopy.photoAlt)} sizes="136px" />
          ),
        }))}
      />
      <WhyUs
        section="z2.home.why"
        layout="medallion"
        ornament
        heading={t(milestoneWhyUs.heading)}
        subheading={t(milestoneWhyUs.subheading)}
        variant="sandal"
        items={milestoneWhyUs.items.map((item) => ({
          icon: item.icon,
          title: t(item.title),
          text: t(item.text),
        }))}
      />
      <DistanceRoute
        section="z2.home.distance"
        id="distance-heading"
        heading={t(milestoneDistance.heading)}
        text={t(milestoneDistance.text)}
        steps={milestoneDistance.steps.map((step) => t(step))}
        action={{
          label: t(milestoneDistance.buttonLabel),
          href: whatsappHref(milestone.whatsappMessage),
          variant: "whatsapp",
        }}
        variant="ivory"
      />
      <FaqTeaser
        section="z2.home.faq"
        layout="split"
        icon={<TempleBell size={52} />}
        heading={t(home.faqTeaser.heading)}
        linkLabel={t(home.faqTeaser.linkLabel)}
        href={zoneHref("milestone", "/faqs")}
        items={featuredFaqs}
        variant="sandal"
      />
    </>
  );
}
