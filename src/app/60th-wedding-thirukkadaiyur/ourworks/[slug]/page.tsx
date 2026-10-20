import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactAside } from "@/components/milestone/ContactAside";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/sections/CtaBand";
import { Gallery } from "@/components/ui/Gallery";
import { Heading } from "@/components/ui/Heading";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { Section } from "@/components/ui/Section";
import { MILESTONE_BASE } from "@/config/milestone";
import { ourWorks } from "@/content/main/ourworks";
import { milestoneEnquiry } from "@/content/milestone/enquiry";
import { milestoneWorks } from "@/content/milestone/gallery";
import { milestoneHome } from "@/content/milestone/home";
import { getMilestoneCaseStudies } from "@/lib/caseStudies";
import { buildMilestoneBreadcrumb } from "@/lib/jsonld/milestoneBreadcrumb";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";
import { zoneHref } from "@/lib/zoneHref";
import styles from "./detail.module.css";

type PageProps = { params: Promise<{ slug: string }> };

// No milestone case studies exist yet, so no pages are generated and every slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getMilestoneCaseStudies().map((study) => ({ slug: study.slug }));
}

function findStudy(slug: string) {
  return getMilestoneCaseStudies().find((study) => study.slug === slug);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const study = findStudy((await params).slug);
  if (!study) return {};
  return buildMetadata({
    title: t(study.title),
    description: t(study.summary),
    path: `${MILESTONE_BASE}/ourworks/${study.slug}`,
  });
}

export default async function MilestoneCaseStudyPage({ params }: PageProps) {
  const study = findStudy((await params).slug);
  if (!study) notFound();

  const detail = ourWorks.detail;
  const images = (study.images ?? []).map((image) => ({ src: image.src, alt: t(image.alt) }));
  const path = `${MILESTONE_BASE}/ourworks/${study.slug}`;

  return (
    <>
      <JsonLd
        data={buildMilestoneBreadcrumb([
          { name: milestoneWorks.seo.title, path: `${MILESTONE_BASE}/ourworks` },
          { name: t(study.title), path },
        ])}
      />
      <Section variant="sandal" labelledBy="case-title" narrow>
        <p>
          <Link href={zoneHref("milestone", "/ourworks")}>{t(detail.backLabel)}</Link>
        </p>
        <p className={styles.meta}>
          {t(detail.eventType)}: {t(study.eventType)}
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
        />
      </Section>
      <Section variant="ivory" narrow>
        <Heading level={2}>{t(detail.occasionHeading)}</Heading>
        <p>{t(study.summary)}</p>
        <Heading level={2}>{t(detail.challengeHeading)}</Heading>
        <p>{t(study.challenge)}</p>
        <Heading level={2}>{t(detail.arrangementsHeading)}</Heading>
        <ul>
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
