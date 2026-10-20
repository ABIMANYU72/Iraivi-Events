import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { CaseStudyFilter } from "@/components/sections/CaseStudyFilter";
import { CaseStudyGrid } from "@/components/sections/CaseStudyGrid";
import { InfoBand } from "@/components/sections/InfoBand";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Section } from "@/components/ui/Section";
import { features } from "@/config/features";
import { ourWorks } from "@/content/main/ourworks";
import { getVisibleCaseStudies, parseZoneFilter } from "@/lib/caseStudies";
import { toCaseStudyCard } from "@/lib/caseStudyCards";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld/breadcrumb";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";
import styles from "./ourworks.module.css";

// Canonical always points at /ourworks, whatever ?zone= is set to.
export const metadata: Metadata = buildMetadata({
  title: ourWorks.seo.title,
  description: ourWorks.seo.description,
  path: "/ourworks",
});

type PageProps = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function OurWorksPage({ searchParams }: PageProps) {
  const zone = parseZoneFilter((await searchParams).zone);
  const all = getVisibleCaseStudies();
  const shown = getVisibleCaseStudies({ zone });
  const showSampleNote = features.SHOW_SAMPLE_CONTENT && all.some((study) => study.isSample);

  const options = [
    { value: "all", label: t(ourWorks.filters.all), href: "/ourworks" },
    {
      value: "milestone",
      label: t(ourWorks.filters.milestone),
      href: "/ourworks?zone=milestone",
    },
    { value: "weddings", label: t(ourWorks.filters.weddings), href: "/ourworks?zone=weddings" },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd([{ name: t(ourWorks.title), path: "/ourworks" }])} />
      <Section variant="sandal" labelledBy="ourworks-heading">
        <SectionHeader
          id="ourworks-heading"
          level={1}
          heading={t(ourWorks.title)}
          subheading={t(ourWorks.intro)}
        />
        {showSampleNote ? <p className={styles.note}>{t(ourWorks.sampleNote)}</p> : null}
        {all.length > 0 ? (
          <CaseStudyFilter label={t(ourWorks.filterLabel)} options={options} active={zone} />
        ) : null}
        {shown.length > 0 ? (
          <CaseStudyGrid items={shown.map((study) => toCaseStudyCard(study))} headingLevel={2} />
        ) : (
          <p className={styles.empty}>{t(ourWorks.emptyState)}</p>
        )}
      </Section>
      <InfoBand
        section="z1.works.process-note"
        id="process-note"
        text={t(ourWorks.processNote)}
        variant="ivory"
        narrow
      />
    </>
  );
}
