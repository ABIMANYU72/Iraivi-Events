import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { CaseStudyGrid } from "@/components/sections/CaseStudyGrid";
import { CtaBand } from "@/components/sections/CtaBand";
import { InfoBand } from "@/components/sections/InfoBand";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Gallery } from "@/components/ui/Gallery";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { features } from "@/config/features";
import { WEDDINGS_BASE } from "@/config/weddings";
import { ourWorks } from "@/content/main/ourworks";
import { weddingsEnquiry } from "@/content/weddings/enquiry";
import { weddingsGallery } from "@/content/weddings/gallery";
import { weddingsWorks as works } from "@/content/weddings/ourworks";
import { getWeddingsCaseStudies } from "@/lib/caseStudies";
import { toCaseStudyCard } from "@/lib/caseStudyCards";
import { buildWeddingsBreadcrumb } from "@/lib/jsonld/weddingsBreadcrumb";
import { buildMetadata, isIndexable } from "@/lib/seo";
import { t } from "@/lib/utils";
import styles from "./ourworks.module.css";

/** True when the page has something to show (a case study or a gallery photo). */
function hasContent(): boolean {
  return getWeddingsCaseStudies().length > 0 || weddingsGallery.length > 0;
}

// An empty page (for example SHOW_SAMPLE_CONTENT=false with no real case studies) is noindex.
export function generateMetadata(): Metadata {
  return buildMetadata({
    title: works.seo.title,
    description: works.seo.description,
    path: `${WEDDINGS_BASE}/ourworks`,
    indexable: isIndexable() && hasContent(),
  });
}

export default function WeddingsOurWorksPage() {
  const studies = getWeddingsCaseStudies();
  const showSampleNote = features.SHOW_SAMPLE_CONTENT && studies.some((study) => study.isSample);
  const galleryImages = weddingsGallery.map((item) => ({
    src: item.src,
    alt: t(item.alt),
    caption: item.caption ? t(item.caption) : undefined,
  }));

  return (
    <>
      <JsonLd
        data={buildWeddingsBreadcrumb([
          { name: works.seo.title, path: `${WEDDINGS_BASE}/ourworks` },
        ])}
      />
      <Section variant="sandal" labelledBy="ourworks-heading">
        <SectionHeader
          divider="sprig"
          id="ourworks-heading"
          level={1}
          heading={t(works.title)}
          subheading={t(works.intro)}
        />
        {showSampleNote ? <p className={styles.note}>{t(works.sampleNote)}</p> : null}
        {studies.length > 0 ? (
          <CaseStudyGrid
            items={studies.map((study) => toCaseStudyCard(study, "weddings"))}
            headingLevel={2}
          />
        ) : (
          <p className={styles.empty}>{t(works.emptyState)}</p>
        )}
      </Section>

      {galleryImages.length > 0 ? (
        <Section variant="ivory" labelledBy="photo-gallery-heading">
          <Heading level={2} id="photo-gallery-heading">
            {t(works.galleryHeading)}
          </Heading>
          <Gallery
            images={galleryImages}
            eagerCount={4}
            labels={{
              open: t(ourWorks.detail.gallery.open),
              close: t(ourWorks.detail.gallery.close),
              previous: t(ourWorks.detail.gallery.previous),
              next: t(ourWorks.detail.gallery.next),
            }}
          />
        </Section>
      ) : null}

      {studies.every((study) => study.isSample) ? (
        <InfoBand
          section="z3.works.expect"
          id="expect-heading"
          divider="sprig"
          heading={t(works.expect.heading)}
          items={works.expect.items.map((item) => ({ title: t(item) }))}
          numbered
          variant="sandal"
        />
      ) : null}

      <CtaBand
        showGuestCount
        showVenueStatus
        showServiceInterest
        copy={weddingsEnquiry.copy}
        heading={t(works.cta.heading)}
        text={t(works.cta.text)}
        source={works.cta.source}
        eventTypeOptions={weddingsEnquiry.eventTypeOptions.map((option) => t(option))}
      />
    </>
  );
}
