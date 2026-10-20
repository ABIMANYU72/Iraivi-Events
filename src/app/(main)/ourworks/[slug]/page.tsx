import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SceneCelebrationTable } from "@/components/graphics/SceneCelebrationTable";
import { SceneFamilyBlessing } from "@/components/graphics/SceneFamilyBlessing";
import { SceneMandapam } from "@/components/graphics/SceneMandapam";
import { Reveal } from "@/components/motion/Reveal";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { JsonLd } from "@/components/seo/JsonLd";
import { Gallery } from "@/components/ui/Gallery";
import { Heading } from "@/components/ui/Heading";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { Section } from "@/components/ui/Section";
import { CaseStudyToc } from "@/components/zone1/CaseStudyToc";
import { NoteBand } from "@/components/zone1/NoteBand";
import { Zone1Cta } from "@/components/zone1/Zone1Cta";
import { enquiryContent } from "@/content/main/enquiry";
import { ourWorks } from "@/content/main/ourworks";
import { getCaseStudyBySlug, getVisibleCaseStudies } from "@/lib/caseStudies";
import { sceneForSlug } from "@/lib/caseStudyCards";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld/breadcrumb";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";
import styles from "./detail.module.css";

type PageProps = { params: Promise<{ slug: string }> };

// Only visible case studies are generated; anything else (unknown, no consent, hidden sample) is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getVisibleCaseStudies().map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const study = getCaseStudyBySlug((await params).slug);
  if (!study) return {};
  return buildMetadata({
    title: t(study.title),
    description: t(study.summary),
    path: `/ourworks/${study.slug}`,
  });
}

export default async function CaseStudyPage({ params }: PageProps) {
  const study = getCaseStudyBySlug((await params).slug);
  if (!study) notFound();

  const detail = ourWorks.detail;
  const images = (study.images ?? []).map((image) => ({ src: image.src, alt: t(image.alt) }));
  const scene = sceneForSlug(study.slug);
  const sections = [
    { id: "occasion", label: t(detail.occasionHeading) },
    { id: "challenge", label: t(detail.challengeHeading) },
    { id: "arrangements", label: t(detail.arrangementsHeading) },
    { id: "outcome", label: t(detail.outcomeHeading) },
  ];

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: t(ourWorks.title), path: "/ourworks" },
          { name: t(study.title), path: `/ourworks/${study.slug}` },
        ])}
      />
      <ScrollProgress />
      <Section variant="sandal" labelledBy="case-title" dataSection="z1.works.detail">
        <p>
          <Link href="/ourworks">{t(detail.backLabel)}</Link>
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
            slot={{ src: images[0].src, alt: images[0].alt }}
            aspectRatio="16 / 9"
            priority
            sizes="(min-width: 64rem) 72rem, 100vw"
          />
        ) : (
          <div className={styles.scene} role="img" aria-label={t(study.title)}>
            {scene === "family" ? <SceneFamilyBlessing className={styles.sceneSvg} /> : null}
            {scene === "mandapam" ? <SceneMandapam className={styles.sceneSvg} /> : null}
            {scene === "table" ? <SceneCelebrationTable className={styles.sceneSvg} /> : null}
          </div>
        )}
      </Section>

      <Section variant="ivory">
        <div className={styles.layout}>
          <aside className={styles.sidebar}>
            <div className={`card-surface ${styles.summary}`}>
              <p className={styles.summaryLabel}>{t(detail.eventType)}</p>
              <p className={styles.summaryValue}>{t(study.eventType)}</p>
              <div className={styles.rule} aria-hidden="true" />
              <CaseStudyToc label={t(study.title)} items={sections} />
            </div>
          </aside>

          <div className={styles.body}>
            <Reveal as="section" className={styles.block}>
              <span className={styles.numeral} aria-hidden="true">
                01
              </span>
              <Heading level={2} id="occasion">
                {t(detail.occasionHeading)}
              </Heading>
              <p>{t(study.summary)}</p>
            </Reveal>

            <Reveal as="section" className={styles.block}>
              <span className={styles.numeral} aria-hidden="true">
                02
              </span>
              <Heading level={2} id="challenge">
                {t(detail.challengeHeading)}
              </Heading>
              <p>{t(study.challenge)}</p>
            </Reveal>

            <Reveal as="section" className={styles.block}>
              <span className={styles.numeral} aria-hidden="true">
                03
              </span>
              <Heading level={2} id="arrangements">
                {t(detail.arrangementsHeading)}
              </Heading>
              <ul className={styles.list}>
                {study.arrangements.map((item) => (
                  <li key={t(item)}>{t(item)}</li>
                ))}
              </ul>
            </Reveal>

            <Reveal as="section" className={styles.block}>
              <span className={styles.numeral} aria-hidden="true">
                04
              </span>
              <Heading level={2} id="outcome">
                {t(detail.outcomeHeading)}
              </Heading>
              <p>{t(study.outcome)}</p>
            </Reveal>
          </div>
        </div>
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

      <NoteBand
        section="z1.works.process-note"
        text={t(ourWorks.processNote)}
        variant={images.length > 0 ? "ivory" : "sandal"}
      />

      <Zone1Cta
        section="z1.works.detail.cta"
        heading={t(detail.cta.heading)}
        text={t(detail.cta.text)}
        source={detail.cta.source}
        eventTypeOptions={enquiryContent.eventTypeOptions.map((option) => t(option))}
        edge={images.length > 0 ? "ivory" : "sandal"}
      />
    </>
  );
}
