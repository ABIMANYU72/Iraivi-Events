import type { Metadata } from "next";
import { ArrangementOptions } from "@/components/milestone/ArrangementOptions";
import { AboutBlock } from "@/components/milestone/AboutBlock";
import { CeremonyCards } from "@/components/milestone/CeremonyCards";
import { ContactAside } from "@/components/milestone/ContactAside";
import { GalleryPreview } from "@/components/milestone/GalleryPreview";
import { MomentsStrip, type Moment } from "@/components/milestone/MomentsStrip";
import { MilestoneHero } from "@/components/milestone/MilestoneHero";
import { TrustBlock } from "@/components/milestone/TrustBlock";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqTeaser } from "@/components/sections/FaqTeaser";
import { InfoBand } from "@/components/sections/InfoBand";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { TestimonialsStrip } from "@/components/sections/TestimonialsStrip";
import { WhyUs } from "@/components/sections/WhyUs";
import { ManifestPicture } from "@/components/ui/ManifestPicture";
import { WaveBand } from "@/components/ui/ornaments/WaveBand";
import { telHref, whatsappHref } from "@/config/contact";
import { MILESTONE_BASE, milestone } from "@/config/milestone";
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
import { milestoneEnquiry } from "@/content/milestone/enquiry";
import { milestoneFaqs } from "@/content/milestone/faqs";
import { gallery, galleryAltPrefix, galleryPreviewFiles } from "@/content/milestone/gallery";
import { getConsentedTestimonials, testimonialsCopy } from "@/content/milestone/testimonials";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMilestoneLocalBusinessJsonLd } from "@/lib/jsonld/milestoneBusiness";
import { buildReviewJsonLd } from "@/lib/jsonld/milestoneReviews";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";
import { zoneHref } from "@/lib/zoneHref";
import styles from "./home.module.css";

const home = milestoneHome;

/** Pairs each "Moments" caption with its real gallery photo; unknown captions are dropped. */
function getMoments(): Moment[] {
  return milestoneMoments.captions.flatMap((caption) => {
    const entry = gallery.find((item) => t(item.caption) === caption);
    if (!entry) return [];
    return [{ file: entry.file, caption, alt: `${t(galleryAltPrefix[entry.level])}: ${caption}` }];
  });
}

export const metadata: Metadata = buildMetadata({
  absoluteTitle: home.seo.title,
  description: home.seo.description,
  path: MILESTONE_BASE,
});

export default function MilestoneHomePage() {
  const eventTypeOptions = milestoneEnquiry.eventTypeOptions.map((option) => t(option));
  const featuredFaqs = milestoneFaqs
    .filter((faq) => faq.featured)
    .map((faq) => ({ id: faq.id, question: t(faq.question), answer: t(faq.answer) }));
  const reviewJsonLd = buildReviewJsonLd(getConsentedTestimonials());
  const stats = milestone.stats.map((stat) => ({ ...stat }));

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
      <ProcessSteps
        ornament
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
      <ArrangementOptions variant="ivory" />
      <InfoBand
        section="z2.home.compare"
        id="compare-heading"
        heading={t(milestoneCompare.heading)}
        ornament
        groups={[milestoneCompare.basic, milestoneCompare.premium].map((group) => ({
          id: group.id,
          title: t(group.title),
          chips: group.chips.map((chip) => t(chip)),
          action: { label: t(group.buttonLabel), href: zoneHref("milestone", group.path) },
        }))}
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
      <TestimonialsStrip
        ornament
        heading={t(testimonialsCopy.heading)}
        subheading={t(testimonialsCopy.subheading)}
        variant="sandal"
        items={getConsentedTestimonials().map((item) => ({
          quote: t(item.quote),
          author: t(item.author),
          photo: (
            <ManifestPicture
              name={item.photo}
              alt={t(testimonialsCopy.photoAlt)}
              sizes="(min-width: 64rem) 25vw, (min-width: 48rem) 45vw, 100vw"
            />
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
      <div className={styles.waveWrap} aria-hidden="true">
        <WaveBand />
      </div>
      <WhyUs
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
      <InfoBand
        section="z2.home.distance"
        id="distance-heading"
        heading={t(milestoneDistance.heading)}
        ornament
        text={t(milestoneDistance.text)}
        steps={milestoneDistance.steps.map((step) => t(step))}
        actions={[
          {
            label: t(milestoneDistance.buttonLabel),
            href: whatsappHref(milestone.whatsappMessage),
            variant: "whatsapp",
          },
        ]}
        variant="ivory"
        narrow
      />
      <FaqTeaser
        heading={t(home.faqTeaser.heading)}
        linkLabel={t(home.faqTeaser.linkLabel)}
        href={zoneHref("milestone", "/faqs")}
        items={featuredFaqs}
        variant="sandal"
      />
      <CtaBand
        ornament
        showGuestCount
        copy={milestoneEnquiry.copy}
        heading={t(home.contact.heading)}
        text={t(home.contact.text)}
        lead={t(home.contact.lead)}
        source={home.contact.source}
        eventTypeOptions={eventTypeOptions}
        aside={
          <ContactAside image={{ file: home.contact.image.file, alt: t(home.contact.image.alt) }} />
        }
      />
    </>
  );
}
