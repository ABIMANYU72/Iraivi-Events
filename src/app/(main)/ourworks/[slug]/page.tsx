import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/sections/CtaBand";
import { InfoBand } from "@/components/sections/InfoBand";
import { Gallery } from "@/components/ui/Gallery";
import { Heading } from "@/components/ui/Heading";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { Section } from "@/components/ui/Section";
import { enquiryContent } from "@/content/main/enquiry";
import { ourWorks } from "@/content/main/ourworks";
import { getCaseStudyBySlug, getVisibleCaseStudies } from "@/lib/caseStudies";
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

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: t(ourWorks.title), path: "/ourworks" },
          { name: t(study.title), path: `/ourworks/${study.slug}` },
        ])}
      />
      <Section variant="sandal" labelledBy="case-title" narrow>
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
        <MediaSlot
          slot={
            images[0]
              ? { src: images[0].src, alt: images[0].alt }
              : { src: undefined, alt: t(study.title) }
          }
          aspectRatio="16 / 9"
          priority
          sizes="(min-width: 48rem) 48rem, 100vw"
        />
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

      <InfoBand
        section="z1.works.process-note"
        id="process-note"
        text={t(ourWorks.processNote)}
        variant="ivory"
        narrow
      />

      <CtaBand
        heading={t(detail.cta.heading)}
        text={t(detail.cta.text)}
        source={detail.cta.source}
        eventTypeOptions={enquiryContent.eventTypeOptions.map((option) => t(option))}
      />
    </>
  );
}
