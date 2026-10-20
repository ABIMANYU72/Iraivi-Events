import type { Metadata } from "next";
import { TempleBell } from "@/components/graphics/TempleBell";
import { AboutBlock } from "@/components/milestone/AboutBlock";
import { ArrangementOptions } from "@/components/milestone/ArrangementOptions";
import { CeremonyCards } from "@/components/milestone/CeremonyCards";
import { DiyaProcess } from "@/components/milestone/DiyaProcess";
import { DistanceRoute } from "@/components/milestone/DistanceRoute";
import { GalleryPreview } from "@/components/milestone/GalleryPreview";
import { MilestoneCompare, type CompareGroup } from "@/components/milestone/MilestoneCompare";
import { MilestoneCta } from "@/components/milestone/MilestoneCta";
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
import { layoutContent } from "@/content/main/layout";
import { milestoneFaqs } from "@/content/milestone/faqs";
import {
  basicGallery,
  gallery,
  galleryAltPrefix,
  galleryPreviewFiles,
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
import { getConsentedTestimonials, testimonialsCopy } from "@/content/milestone/testimonials";
import { buildMilestoneLocalBusinessJsonLd } from "@/lib/jsonld/milestoneBusiness";
import { buildReviewJsonLd } from "@/lib/jsonld/milestoneReviews";
import { hasManifestImage } from "@/lib/milestoneImages";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";
import { zoneHref } from "@/lib/zoneHref";

const home = milestoneHome;

/** Pairs each "Moments" caption with its real gallery photo; unknown captions are dropped. */
function getMoments(): Moment[] {
  return milestoneMoments.captions.flatMap((caption) => {
    const entry = gallery.find(
      (item) => t(item.caption) === caption && hasManifestImage(item.file),
    );
    if (!entry) return [];
    return [{ file: entry.file, caption, alt: `${t(galleryAltPrefix[entry.level])}: ${caption}` }];
  });
}

/** Caption chips with the first three real thumbnails of their gallery level. */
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
    chips,
    thumbs: thumbs.slice(0, 3),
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
  const testimonials = getConsentedTestimonials();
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
        call={{ label: t(home.hero.callLabel), href: telHref }}
        whatsapp={{
          label: t(home.hero.whatsappLabel),
          href: whatsappHref(milestone.whatsappMessage),
        }}
        enquiry={{ label: t(home.hero.enquiryLabel), href: "#enquiry" }}
        ratingText={milestone.SHOW_GOOGLE_RATING ? milestone.googleRatingText : undefined}
        reassurance={home.hero.reassurance.map((line) => t(line))}
        image={{ file: home.hero.image.file, alt: t(home.hero.image.alt) }}
      />
      <TrustBlock
        heading={t(home.trust.heading)}
        text={t(home.trust.text)}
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
        href={zoneHref("milestone", "/ourworks#gallery")}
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
      <GalleryPreview
        heading={t(home.gallery.heading)}
        subheading={t(home.gallery.subheading)}
        buttonLabel={t(home.gallery.buttonLabel)}
        href={zoneHref("milestone", "/ourworks#gallery")}
        files={galleryPreviewFiles}
        imageAlt={t(home.gallery.imageAlt)}
        variant="ivory"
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
          author: t(item.author),
          photo: (
            <ManifestPicture name={item.photo} alt={t(testimonialsCopy.photoAlt)} sizes="136px" />
          ),
        }))}
      />
      <AboutBlock
        heading={t(milestoneAbout.heading)}
        tagline={t(milestoneAbout.tagline)}
        points={milestoneAbout.points.map((point) => ({
          title: t(point.title),
          text: t(point.text),
        }))}
        image={{ file: milestoneAbout.image.file, alt: t(milestoneAbout.image.alt) }}
        call={{ label: t(milestoneAbout.callLink), href: telHref }}
        variant="ivory"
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
      <MilestoneCta
        section="z2.home.contact"
        heading={t(home.contact.heading)}
        text={t(home.contact.text)}
        lead={t(home.contact.lead)}
        source={home.contact.source}
      />
    </>
  );
}
