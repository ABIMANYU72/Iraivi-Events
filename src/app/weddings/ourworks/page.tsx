import type { Metadata } from "next";
import { SceneCelebrationTable } from "@/components/graphics/SceneCelebrationTable";
import { carouselLabels as getCarouselLabels } from "@/components/gallery/GalleryServiceSection";
import { CelebrationStory } from "@/components/milestone/CelebrationStory";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";
import { ArchFrame } from "@/components/ui/ornaments/ArchFrame";
import { isTestimonialsEnabled } from "@/config/navigation";
import { WEDDINGS_BASE } from "@/config/weddings";
import type { Celebration } from "@/content/milestone/celebrations";
import {
  getWeddingCelebrationImages,
  weddingCelebrations,
  weddingCelebrationsPage as page,
} from "@/content/weddings/celebrations";
import { buildWeddingsBreadcrumb } from "@/lib/jsonld/weddingsBreadcrumb";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";
import { zoneHref } from "@/lib/zoneHref";
import styles from "./ourworks.module.css";

export const metadata: Metadata = buildMetadata({
  title: page.seo.title,
  description: page.seo.description,
  path: `${WEDDINGS_BASE}/ourworks`,
});

const BEAT_KEYS = ["contact", "ceremony", "unique", "ending"] as const;

function toBeats(story: Celebration["story"]) {
  return BEAT_KEYS.map((key) => ({ title: t(page.beats[key]), text: t(story[key]) }));
}

export default function WeddingsCelebrationsPage() {
  const testimonialsOn = isTestimonialsEnabled();
  const carouselLabels = getCarouselLabels();

  return (
    <>
      <JsonLd
        data={buildWeddingsBreadcrumb([
          { name: page.seo.title, path: `${WEDDINGS_BASE}/ourworks` },
        ])}
      />
      <PageHero
        section="z3.works.hero"
        id="ourworks-heading"
        title={t(page.title)}
        intro={t(page.intro)}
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
      <Section variant="sandal" dataSection="z3.works.stories" id="celebrations">
        <div className={styles.stories}>
          {weddingCelebrations.map((celebration, index) => {
            const images = getWeddingCelebrationImages(celebration.id);
            if (!images) return null;
            const label = t(celebration.label);
            return (
              <CelebrationStory
                key={celebration.id}
                index={index}
                id={celebration.id}
                palette="weddings"
                label={label}
                couple={t(celebration.couple)}
                coupleAlt={t(page.coupleAlt)}
                coupleImage={images.couple}
                summary={t(celebration.summary)}
                beats={toBeats(celebration.story)}
                slides={images.slides.map((slide, n) => ({
                  ...slide,
                  alt: `${label}: ${t(page.momentAlt)} ${n + 1}`,
                }))}
                carouselLabels={carouselLabels}
                carouselTitle={`${label}: ${t(page.slideshowLabel)}`}
                testimonial={
                  testimonialsOn
                    ? {
                        label: t(page.testimonialButton),
                        href: zoneHref("weddings", `/testimonials#${celebration.id}`),
                      }
                    : undefined
                }
              />
            );
          })}
        </div>
      </Section>
    </>
  );
}
