import type { Metadata } from "next";
import { GopuramSkyline } from "@/components/graphics/GopuramSkyline";
import { KolamTile } from "@/components/graphics/KolamTile";
import { CelebrationStory } from "@/components/milestone/CelebrationStory";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { carouselLabels as getCarouselLabels } from "@/components/gallery/GalleryServiceSection";
import { MILESTONE_BASE } from "@/config/milestone";
import { isTestimonialsEnabled } from "@/config/navigation";
import {
  celebrations,
  celebrationsPage as page,
  getCelebrationImages,
  type Celebration,
} from "@/content/milestone/celebrations";
import { buildMilestoneBreadcrumb } from "@/lib/jsonld/milestoneBreadcrumb";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";
import { zoneHref } from "@/lib/zoneHref";
import styles from "./works.module.css";

export const metadata: Metadata = buildMetadata({
  title: page.seo.title,
  description: page.seo.description,
  path: `${MILESTONE_BASE}/ourworks`,
});

const BEAT_KEYS = ["contact", "ceremony", "unique", "ending"] as const;

function toBeats(story: Celebration["story"]) {
  return BEAT_KEYS.map((key) => ({ title: t(page.beats[key]), text: t(story[key]) }));
}

export default function MilestoneCelebrationsPage() {
  const testimonialsOn = isTestimonialsEnabled();
  const carouselLabels = getCarouselLabels();

  return (
    <>
      <JsonLd
        data={buildMilestoneBreadcrumb([
          { name: page.seo.title, path: `${MILESTONE_BASE}/ourworks` },
        ])}
      />
      <PageHero
        section="z2.works.hero"
        id="celebrations-title"
        title={t(page.title)}
        intro={t(page.intro)}
        decor="kolam"
        strip={
          <div className={styles.skyline} aria-hidden="true">
            <GopuramSkyline layer={2} />
          </div>
        }
      />
      <Section variant="sandal" dataSection="z2.works.stories" id="celebrations">
        <KolamTile opacity={0.05} />
        <div className={styles.stories}>
          {celebrations.map((celebration, index) => {
            const images = getCelebrationImages(celebration.id);
            if (!images) return null;
            const label = t(celebration.label);
            return (
              <div key={celebration.id} className={styles.chapter}>
                <CelebrationStory
                  index={index}
                  id={celebration.id}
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
                          href: zoneHref("milestone", `/testimonials#${celebration.id}`),
                        }
                      : undefined
                  }
                />
              </div>
            );
          })}
        </div>
      </Section>
    </>
  );
}
