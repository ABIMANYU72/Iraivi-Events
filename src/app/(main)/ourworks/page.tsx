import type { Metadata } from "next";
import { carouselLabels as getCarouselLabels } from "@/components/gallery/GalleryServiceSection";
import { CelebrationStory } from "@/components/milestone/CelebrationStory";
import { CaseStudyFilter } from "@/components/sections/CaseStudyFilter";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { NoteBand } from "@/components/zone1/NoteBand";
import { isTestimonialsEnabled } from "@/config/navigation";
import {
  celebrations,
  celebrationsPage as milestonePage,
  getCelebrationImages,
  type Celebration,
} from "@/content/milestone/celebrations";
import { ourWorks } from "@/content/main/ourworks";
import {
  getWeddingCelebrationImages,
  weddingCelebrations,
  weddingCelebrationsPage as weddingsPage,
} from "@/content/weddings/celebrations";
import { parseZoneFilter } from "@/lib/caseStudies";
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

const BEAT_KEYS = ["contact", "ceremony", "unique", "ending"] as const;

type Group = {
  zone: "milestone" | "weddings";
  heading: string;
  page: typeof milestonePage | typeof weddingsPage;
  items: Celebration[];
  images: (id: string) => ReturnType<typeof getCelebrationImages>;
};

export default async function OurWorksPage({ searchParams }: PageProps) {
  const zone = parseZoneFilter((await searchParams).zone);
  const testimonialsOn = isTestimonialsEnabled();
  const carouselLabels = getCarouselLabels();

  const groups: Group[] = [
    {
      zone: "milestone",
      heading: t(ourWorks.filters.milestone),
      page: milestonePage,
      items: celebrations,
      images: getCelebrationImages,
    },
    {
      zone: "weddings",
      heading: t(ourWorks.filters.weddings),
      page: weddingsPage,
      items: weddingCelebrations,
      images: getWeddingCelebrationImages,
    },
  ];
  const shown = groups.filter((group) => zone === "all" || zone === group.zone);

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
        <CaseStudyFilter
          section="z1.works.filter"
          label={t(ourWorks.filterLabel)}
          options={options}
          active={zone}
          align="start"
        />
      </PageHero>
      <Section variant="sandal" dataSection="z1.works.grid">
        <div className={styles.groups}>
          {shown.map((group) => (
            // The Weddings cards use the rose gold and teal tokens of that site
            <div
              key={group.zone}
              className={styles.group}
              data-zone={group.zone === "weddings" ? "weddings" : undefined}
            >
              {zone === "all" ? (
                <Heading level={2} size={2} className={styles.groupHeading}>
                  {group.heading}
                </Heading>
              ) : null}
              <div className={styles.stories}>
                {group.items.map((celebration, index) => {
                  const images = group.images(celebration.id);
                  if (!images) return null;
                  const label = t(celebration.label);
                  return (
                    <CelebrationStory
                      key={celebration.id}
                      index={index}
                      id={celebration.id}
                      palette={group.zone}
                      label={label}
                      couple={t(celebration.couple)}
                      coupleAlt={t(group.page.coupleAlt)}
                      coupleImage={images.couple}
                      summary={t(celebration.summary)}
                      beats={BEAT_KEYS.map((key) => ({
                        title: t(group.page.beats[key]),
                        text: t(celebration.story[key]),
                      }))}
                      slides={images.slides.map((slide, n) => ({
                        ...slide,
                        alt: `${group.heading}, ${label}: ${t(group.page.momentAlt)} ${n + 1}`,
                      }))}
                      carouselLabels={carouselLabels}
                      carouselTitle={`${group.heading}, ${label}: ${t(group.page.slideshowLabel)}`}
                      testimonial={
                        testimonialsOn
                          ? {
                              label: t(group.page.testimonialButton),
                              href: `/testimonials#${celebration.id}`,
                            }
                          : undefined
                      }
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </Section>
      <NoteBand section="z1.works.process-note" text={t(ourWorks.processNote)} variant="ivory" />
    </>
  );
}
