import type { Metadata } from "next";
import { GopuramSkyline } from "@/components/graphics/GopuramSkyline";
import { FamilyQuotes } from "@/components/milestone/FamilyQuotes";
import { GalleryTabs } from "@/components/milestone/GalleryTabs";
import { MilestoneCta } from "@/components/milestone/MilestoneCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { CaseStudyGrid } from "@/components/sections/CaseStudyGrid";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Gallery } from "@/components/ui/Gallery";
import { ManifestPicture } from "@/components/ui/ManifestPicture";
import { Section } from "@/components/ui/Section";
import { MILESTONE_BASE } from "@/config/milestone";
import { ourWorks } from "@/content/main/ourworks";
import {
  basicGallery,
  galleryAltPrefix,
  milestoneWorks,
  premiumGallery,
  type GalleryEntry,
} from "@/content/milestone/gallery";
import { getConsentedTestimonials, testimonialsCopy } from "@/content/milestone/testimonials";
import { getMilestoneCaseStudies } from "@/lib/caseStudies";
import { toCaseStudyCard } from "@/lib/caseStudyCards";
import { buildMilestoneBreadcrumb } from "@/lib/jsonld/milestoneBreadcrumb";
import { buildGalleryItems } from "@/lib/milestoneImages";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";
import styles from "./works.module.css";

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
      <PageHero
        section="z2.works.hero"
        id="gallery-title"
        title={t(milestoneWorks.title)}
        intro={t(milestoneWorks.intro)}
        decor="kolam"
        strip={
          <div className={styles.skyline} aria-hidden="true">
            <GopuramSkyline layer={2} />
          </div>
        }
      />
      <Section variant="sandal" id="gallery" dataSection="z2.works.tabs" className={styles.tabs}>
        <GalleryTabs
          sticky
          label={t(milestoneWorks.tabsLabel)}
          initialId={service}
          tabs={[
            {
              id: "basic",
              label: t(milestoneWorks.tabs.basic),
              intro: t(milestoneWorks.tabIntros.basic),
              panel: (
                <Gallery
                  layout="masonry"
                  numbered
                  lightbox="rich"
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
                  layout="masonry"
                  numbered
                  lightbox="rich"
                  images={toItems(premiumGallery, "premium")}
                  labels={labels}
                  eagerCount={service === "premium" ? EAGER_COUNT : 0}
                />
              ),
            },
          ]}
        />
      </Section>

      <FamilyQuotes
        section="z2.works.families"
        heading={t(testimonialsCopy.worksHeading)}
        variant="ivory"
        items={testimonials.map((item) => ({
          quote: t(item.quote),
          author: t(item.author),
          photo: (
            <ManifestPicture name={item.photo} alt={t(testimonialsCopy.photoAlt)} sizes="88px" />
          ),
        }))}
      />

      {caseStudies.length > 0 ? (
        <Section variant="sandal" labelledBy="stories-heading" dataSection="z2.works.stories">
          <SectionHeader id="stories-heading" ornament heading={t(milestoneWorks.storiesHeading)} />
          <CaseStudyGrid items={caseStudies.map((study) => toCaseStudyCard(study, "milestone"))} />
        </Section>
      ) : null}

      <MilestoneCta
        section="z2.works.cta"
        heading={t(milestoneWorks.cta.heading)}
        text={t(milestoneWorks.cta.text)}
        source={milestoneWorks.cta.source}
      />
    </>
  );
}
