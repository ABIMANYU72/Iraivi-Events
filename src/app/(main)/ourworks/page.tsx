import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { CaseStudyFilter } from "@/components/sections/CaseStudyFilter";
import { CaseStudyGrid } from "@/components/sections/CaseStudyGrid";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { NoteBand } from "@/components/zone1/NoteBand";
import { WorksEmpty } from "@/components/zone1/WorksEmpty";
import { telHref, whatsappHref } from "@/config/contact";
import { features } from "@/config/features";
import { home } from "@/content/main/home";
import { ourWorks } from "@/content/main/ourworks";
import { getVisibleCaseStudies, parseZoneFilter } from "@/lib/caseStudies";
import { sceneForSlug, toCaseStudyCard } from "@/lib/caseStudyCards";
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
      <PageHero
        section="z1.works.hero"
        id="ourworks-heading"
        title={t(ourWorks.title)}
        intro={t(ourWorks.intro)}
        align="start"
        wave
      >
        {all.length > 0 ? (
          <CaseStudyFilter
            section="z1.works.filter"
            label={t(ourWorks.filterLabel)}
            options={options}
            active={zone}
            align="start"
          />
        ) : null}
      </PageHero>
      <Section variant="sandal" dataSection="z1.works.grid">
        {showSampleNote ? <p className={styles.note}>{t(ourWorks.sampleNote)}</p> : null}
        {shown.length > 0 ? (
          <CaseStudyGrid
            key={zone}
            layout="masonry"
            items={shown.map((study) => ({
              ...toCaseStudyCard(study),
              scene: sceneForSlug(study.slug),
            }))}
            headingLevel={2}
          />
        ) : (
          <WorksEmpty
            section="z1.works.empty"
            text={t(ourWorks.emptyState)}
            actions={[
              { label: t(home.hero.callLabel), href: telHref, variant: "primary" },
              { label: t(home.hero.whatsappLabel), href: whatsappHref(), variant: "whatsapp" },
            ]}
          />
        )}
      </Section>
      <NoteBand section="z1.works.process-note" text={t(ourWorks.processNote)} variant="ivory" />
    </>
  );
}
