import type { Metadata } from "next";
import { SceneCelebrationTable } from "@/components/graphics/SceneCelebrationTable";
import { JsonLd } from "@/components/seo/JsonLd";
import { CaseStudyGrid } from "@/components/sections/CaseStudyGrid";
import { PageHero } from "@/components/sections/PageHero";
import { Gallery } from "@/components/ui/Gallery";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { ArchFrame } from "@/components/ui/ornaments/ArchFrame";
import { ExpectBand } from "@/components/weddings/ExpectBand";
import { WeddingsCta } from "@/components/weddings/WeddingsCta";
import { WorksEmpty } from "@/components/zone1/WorksEmpty";
import { telHref, whatsappHref } from "@/config/contact";
import { features } from "@/config/features";
import { WEDDINGS_BASE, weddings } from "@/config/weddings";
import { ourWorks } from "@/content/main/ourworks";
import { weddingsGallery } from "@/content/weddings/gallery";
import { weddingsHome } from "@/content/weddings/home";
import { weddingsWorks as works } from "@/content/weddings/ourworks";
import { getWeddingsCaseStudies } from "@/lib/caseStudies";
import { sceneForSlug, toCaseStudyCard } from "@/lib/caseStudyCards";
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
      <PageHero
        section="z3.works.hero"
        id="ourworks-heading"
        title={t(works.title)}
        intro={t(works.intro)}
        align="start"
        decor="garland"
        aside={
          <div className={styles.arch} aria-hidden="true">
            <ArchFrame aspectRatio="4 / 5" variant="window">
              <div className={styles.scene}>
                <SceneCelebrationTable className={styles.sceneSvg} />
              </div>
            </ArchFrame>
          </div>
        }
        wave
      />
      <Section variant="sandal" dataSection="z3.works.grid">
        {showSampleNote ? <p className={styles.note}>{t(works.sampleNote)}</p> : null}
        {studies.length > 0 ? (
          <CaseStudyGrid
            layout="arch"
            items={studies.map((study) => ({
              ...toCaseStudyCard(study, "weddings"),
              scene: sceneForSlug(study.slug),
            }))}
            headingLevel={2}
          />
        ) : (
          <WorksEmpty
            section="z3.works.empty"
            ornament="sprig"
            text={t(works.emptyState)}
            actions={[
              { label: t(weddingsHome.hero.callLabel), href: telHref, variant: "primary" },
              {
                label: t(weddingsHome.hero.whatsappLabel),
                href: whatsappHref(weddings.whatsappMessage),
                variant: "whatsapp",
              },
            ]}
          />
        )}
      </Section>

      {galleryImages.length > 0 ? (
        <Section variant="ivory" labelledBy="photo-gallery-heading" dataSection="z3.works.gallery">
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
        <ExpectBand
          section="z3.works.expect"
          id="expect-heading"
          heading={t(works.expect.heading)}
          items={works.expect.items.map((item) => t(item))}
        />
      ) : null}

      <WeddingsCta
        section="z3.works.cta"
        heading={t(works.cta.heading)}
        text={t(works.cta.text)}
        source={works.cta.source}
      />
    </>
  );
}
