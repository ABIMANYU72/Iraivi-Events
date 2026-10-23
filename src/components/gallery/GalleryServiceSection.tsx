import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { OrnamentDivider } from "@/components/ui/ornaments/OrnamentDivider";
import { SprigDivider } from "@/components/ui/ornaments/SprigDivider";
import sectionStyles from "@/components/ui/Section.module.css";
import { galleryCopy, mediaCopy } from "@/content/gallery-copy";
import type { ResolvedGalleryService, ServiceItem } from "@/lib/media/gallery";
import { cx, t } from "@/lib/utils";
import { GalleryCarousel, type CarouselLabels, type CarouselSlide } from "./GalleryCarousel";
import { zoneLooks } from "./zones";
import styles from "./GalleryServiceSection.module.css";

export type GalleryServiceSectionProps = {
  service: ResolvedGalleryService;
  /** The section's id: the service id, or "<service-id>-<zone>" on Zone 1 */
  anchorId: string;
  /** Section ID from docs/Content.md, for example "z2.gallery.service" */
  dataSection: string;
  /** Position in the list, for the alternating ivory and sandal backgrounds */
  index: number;
  /** H2 on a zone's own page; H3 under Zone 1's group headings */
  headingLevel?: 2 | 3;
  /** The very first carousel of the page loads its centre slide eagerly */
  priority?: boolean;
};

/** The words the carousel and its Lightbox use (all in src/content/gallery-copy.ts). */
export function carouselLabels(): CarouselLabels {
  const c = galleryCopy.carousel;
  return {
    previous: t(c.previous),
    next: t(c.next),
    pause: t(c.pause),
    play: t(c.play),
    slideOf: t(c.slideOf),
    video: t(c.video),
    sample: t(mediaCopy.sample),
    open: t(mediaCopy.lightbox.open),
    playVideo: t(mediaCopy.player.play),
    close: t(mediaCopy.lightbox.close),
    lightboxPrevious: t(mediaCopy.lightbox.previous),
    lightboxNext: t(mediaCopy.lightbox.next),
    watchOnYoutube: t(mediaCopy.player.watchOnYoutube),
  };
}

function toSlide(item: ServiceItem): CarouselSlide {
  if (item.kind === "photo") {
    return {
      kind: "photo",
      key: item.key,
      image: item.image,
      alt: item.alt,
      caption: item.caption,
      ...(item.level ? { level: item.level } : {}),
      sample: item.sample,
    };
  }
  return {
    kind: "video",
    key: item.key,
    youtubeId: item.video.youtubeId,
    title: item.title,
    portrait: item.video.portrait,
    ...(item.video.duration ? { duration: item.video.duration } : {}),
    ...(item.video.cover ? { cover: item.video.cover } : {}),
    caption: item.caption,
    sample: item.sample,
  };
}

/**
 * One gallery service: its title as a subtitle with a small ornament, the optional summary and
 * the carousel of its photos and videos. The same component draws it on a zone's own Gallery and
 * inside Zone 1's group, so the two always match. The frame follows the service's zone. The
 * section itself is not a landmark: the carousel inside is the one region, named after the service.
 */
export function GalleryServiceSection({
  service,
  anchorId,
  dataSection,
  index,
  headingLevel = 2,
  priority = false,
}: GalleryServiceSectionProps) {
  const look = zoneLooks[service.zone];
  const headingId = `${anchorId}-title`;
  const title = t(service.title);
  return (
    <section
      id={anchorId}
      data-section={dataSection}
      data-service={service.id}
      className={cx(
        sectionStyles.section,
        sectionStyles[index % 2 === 0 ? "ivory" : "sandal"],
        styles.service,
      )}
    >
      <Container>
        <header className={styles.head}>
          <Heading level={headingLevel} size={2} id={headingId} align="center">
            {title}
          </Heading>
          {look.fallback === "sprig" ? (
            <SprigDivider className={styles.ornament} />
          ) : (
            <OrnamentDivider className={styles.ornament} />
          )}
          {service.summary ? <p className={styles.summary}>{t(service.summary)}</p> : null}
        </header>
      </Container>
      <GalleryCarousel
        title={title}
        slides={service.items.map(toSlide)}
        frame={look.frame}
        fallback={look.fallback}
        priority={priority}
        labels={carouselLabels()}
      />
    </section>
  );
}
