import type { Metadata } from "next";
import { ContactAside } from "@/components/milestone/ContactAside";
import { GalleryTabs } from "@/components/milestone/GalleryTabs";
import { JsonLd } from "@/components/seo/JsonLd";
import { CaseStudyGrid } from "@/components/sections/CaseStudyGrid";
import { CtaBand } from "@/components/sections/CtaBand";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { TestimonialsStrip } from "@/components/sections/TestimonialsStrip";
import { Gallery } from "@/components/ui/Gallery";
import { ManifestPicture } from "@/components/ui/ManifestPicture";
import { Section } from "@/components/ui/Section";
import { MILESTONE_BASE } from "@/config/milestone";
import { milestoneHome } from "@/content/milestone/home";
import { milestoneEnquiry } from "@/content/milestone/enquiry";
import {
  basicGallery,
  galleryAltPrefix,
  milestoneWorks,
  premiumGallery,
  type GalleryEntry,
} from "@/content/milestone/gallery";
import { getConsentedTestimonials, testimonialsCopy } from "@/content/milestone/testimonials";
import { ourWorks } from "@/content/main/ourworks";
import { getMilestoneCaseStudies } from "@/lib/caseStudies";
import { toCaseStudyCard } from "@/lib/caseStudyCards";
import { buildMilestoneBreadcrumb } from "@/lib/jsonld/milestoneBreadcrumb";
import { buildGalleryItems } from "@/lib/milestoneImages";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";

// The canonical stays on the plain path whatever ?service= is set to.
export const metadata: Metadata = buildMetadata({
  title: milestoneWorks.seo.title,
  description: milestoneWorks.seo.description,
  path: `${MILESTONE_BASE}/ourworks`,
});

type PageProps = { searchParams: Promise<Record<string, string | string[] | undefined>> };

/** First row of thumbnails: four across on wide screens. */
const EAGER_COUNT = 4;

function toItems(entries: GalleryEntry[], level: "basic" | "premium") {
  return buildGalleryItems(
    entries.map((entry) => ({ file: entry.file, caption: t(entry.caption) })),
    t(galleryAltPrefix[level]),
  );
}

export default async function MilestoneOurWorksPage({ searchParams }: PageProps) {
  const raw = (await searchParams).service;
  const service = (Array.isArray(raw) ? raw[0] : raw) === "premium" ? "premium" : "basic";
  const labels = {
    open: t(ourWorks.detail.gallery.open),
    close: t(ourWorks.detail.gallery.close),
    previous: t(ourWorks.detail.gallery.previous),
    next: t(ourWorks.detail.gallery.next),
  };
  const caseStudies = getMilestoneCaseStudies();
  const testimonials = getConsentedTestimonials();

  return (
    <>
      <JsonLd
        data={buildMilestoneBreadcrumb([
          { name: milestoneWorks.seo.title, path: `${MILESTONE_BASE}/ourworks` },
        ])}
      />
      <Section variant="sandal" id="gallery" labelledBy="gallery-title">
        <SectionHeader
          id="gallery-title"
          level={1}
          ornament
          heading={t(milestoneWorks.title)}
          subheading={t(milestoneWorks.intro)}
        />
        <GalleryTabs
          label={t(milestoneWorks.tabsLabel)}
          initialId={service}
          tabs={[
            {
              id: "basic",
              label: t(milestoneWorks.tabs.basic),
              intro: t(milestoneWorks.tabIntros.basic),
              panel: (
                <Gallery
                  images={toItems(basicGallery, "basic")}
                  labels={labels}
                  eagerCount={service === "basic" ? EAGER_COUNT : 0}
                />
              ),
            },
            {
              id: "premium",
              label: t(milestoneWorks.tabs.premium),
              intro: t(milestoneWorks.tabIntros.premium),
              panel: (
                <Gallery
                  images={toItems(premiumGallery, "premium")}
                  labels={labels}
                  eagerCount={service === "premium" ? EAGER_COUNT : 0}
                />
              ),
            },
          ]}
        />
      </Section>

      <TestimonialsStrip
        ornament
        heading={t(testimonialsCopy.worksHeading)}
        variant="ivory"
        items={testimonials.map((item) => ({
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

      {caseStudies.length > 0 ? (
        <Section variant="sandal" labelledBy="stories-heading">
          <SectionHeader id="stories-heading" ornament heading={t(milestoneWorks.storiesHeading)} />
          <CaseStudyGrid items={caseStudies.map((study) => toCaseStudyCard(study, "milestone"))} />
        </Section>
      ) : null}

      <CtaBand
        ornament
        showGuestCount
        copy={milestoneEnquiry.copy}
        heading={t(milestoneWorks.cta.heading)}
        text={t(milestoneWorks.cta.text)}
        source={milestoneWorks.cta.source}
        eventTypeOptions={milestoneEnquiry.eventTypeOptions.map((option) => t(option))}
        aside={
          <ContactAside
            image={{
              file: milestoneHome.contact.image.file,
              alt: t(milestoneHome.contact.image.alt),
            }}
          />
        }
      />
    </>
  );
}
