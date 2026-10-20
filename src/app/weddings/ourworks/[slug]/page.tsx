import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { Gallery } from "@/components/ui/Gallery";
import { Heading } from "@/components/ui/Heading";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { Section } from "@/components/ui/Section";
import { ArchFrame } from "@/components/ui/ornaments/ArchFrame";
import { WeddingsCta } from "@/components/weddings/WeddingsCta";
import { SceneCelebrationTable } from "@/components/graphics/SceneCelebrationTable";
import { SceneFamilyBlessing } from "@/components/graphics/SceneFamilyBlessing";
import { SceneMandapam } from "@/components/graphics/SceneMandapam";
import { WEDDINGS_BASE } from "@/config/weddings";
import { ourWorks } from "@/content/main/ourworks";
import { weddingsWorks as works } from "@/content/weddings/ourworks";
import { getWeddingsCaseStudies } from "@/lib/caseStudies";
import { sceneForSlug } from "@/lib/caseStudyCards";
import { buildWeddingsBreadcrumb } from "@/lib/jsonld/weddingsBreadcrumb";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";
import { zoneHref } from "@/lib/zoneHref";
import styles from "./detail.module.css";

type PageProps = { params: Promise<{ slug: string }> };

// Only visible weddings case studies are generated; anything else (unknown, no consent, hidden
// sample) is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getWeddingsCaseStudies().map((study) => ({ slug: study.slug }));
}

function findStudy(slug: string) {
  return getWeddingsCaseStudies().find((study) => study.slug === slug);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const study = findStudy((await params).slug);
  if (!study) return {};
  return buildMetadata({
    title: t(study.title),
    description: t(study.summary),
    path: `${WEDDINGS_BASE}/ourworks/${study.slug}`,
  });
}

export default async function WeddingsCaseStudyPage({ params }: PageProps) {
  const study = findStudy((await params).slug);
  if (!study) notFound();

  const detail = ourWorks.detail;
  const scene = sceneForSlug(study.slug);
  const images = (study.images ?? []).map((image) => ({ src: image.src, alt: t(image.alt) }));

  return (
    <>
      <JsonLd
        data={buildWeddingsBreadcrumb([
          { name: works.seo.title, path: `${WEDDINGS_BASE}/ourworks` },
          { name: t(study.title), path: `${WEDDINGS_BASE}/ourworks/${study.slug}` },
        ])}
      />
      <Section variant="sandal" labelledBy="case-title" narrow>
        <p>
          <Link href={zoneHref("weddings", "/ourworks")}>{t(detail.backLabel)}</Link>
        </p>
        <p className={styles.meta}>
          <span>
            {t(detail.eventType)}: {t(study.eventType)}
          </span>
          {study.isSample ? <span className={styles.badge}>{t(ourWorks.sampleBadge)}</span> : null}
        </p>
        <Heading level={1} id="case-title">
          {t(study.title)}
        </Heading>
        {images[0] ? (
          <MediaSlot
            shape="arch"
            aspectRatio="4 / 3"
            slot={{ src: images[0].src, alt: images[0].alt }}
            priority
          />
        ) : (
          <div className={styles.scene} role="img" aria-label={t(study.title)}>
            <ArchFrame aspectRatio="4 / 3">
              <div className={styles.sceneFill}>
                {scene === "family" ? <SceneFamilyBlessing className={styles.sceneSvg} /> : null}
                {scene === "mandapam" ? <SceneMandapam className={styles.sceneSvg} /> : null}
                {scene === "table" ? <SceneCelebrationTable className={styles.sceneSvg} /> : null}
              </div>
            </ArchFrame>
          </div>
        )}
      </Section>
      <Section variant="ivory" narrow>
        <Heading level={2}>{t(detail.occasionHeading)}</Heading>
        <p>{t(study.summary)}</p>
        <Heading level={2}>{t(detail.challengeHeading)}</Heading>
        <p>{t(study.challenge)}</p>
        <Heading level={2}>{t(detail.arrangementsHeading)}</Heading>
        <ul className={styles.list}>
          {study.arrangements.map((item) => (
            <li key={t(item)}>{t(item)}</li>
          ))}
        </ul>
        <Heading level={2}>{t(detail.outcomeHeading)}</Heading>
        <p>{t(study.outcome)}</p>
      </Section>
      {images.length > 0 ? (
        <Section variant="sandal" labelledBy="gallery-heading">
          <Heading level={2} id="gallery-heading">
            {t(detail.galleryHeading)}
          </Heading>
          <Gallery
            images={images}
            labels={{
              open: t(detail.gallery.open),
              close: t(detail.gallery.close),
              previous: t(detail.gallery.previous),
              next: t(detail.gallery.next),
            }}
          />
        </Section>
      ) : null}
      <WeddingsCta
        section="z3.works.cta"
        heading={t(detail.cta.heading)}
        text={t(detail.cta.text)}
        source="weddings-ourworks"
      />
    </>
  );
}
