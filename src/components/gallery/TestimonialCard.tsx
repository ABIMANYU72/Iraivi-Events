import { Quote } from "lucide-react";
import { LotusLine } from "@/components/graphics/LotusLine";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { SprigMark } from "@/components/ui/ornaments/SprigMark";
import { t } from "@/lib/utils";
import type { ResolvedTestimonial } from "@/lib/media/testimonials";
import { MediaImage } from "./MediaImage";
import { ReadMore } from "./ReadMore";
import { VideoPlayer, type VideoPlayerLabels } from "./VideoPlayer";
import type { ZoneLook } from "./zones";
import styles from "./TestimonialCard.module.css";

export type TestimonialCardLabels = {
  readMore: string;
  readLess: string;
  viewExperience: string;
  sample: string;
  photoAlt: string;
  player: VideoPlayerLabels;
};

type TestimonialCardProps = {
  item: ResolvedTestimonial;
  look: ZoneLook;
  labels: TestimonialCardLabels;
  /** Link of "View their experience"; leave out when there is no visible project */
  projectHref?: string;
  /** Position in the list: the cards slide in from alternating sides */
  index: number;
  /** Load the first card's picture eagerly */
  priority?: boolean;
};

/** The big quote mark; its outline draws in the first time the card is seen. */
function QuoteMark() {
  return (
    <svg className={styles.quoteMark} viewBox="0 0 56 40" aria-hidden="true" focusable="false">
      <path
        pathLength="1"
        d="M20 3C10 5 4 12 4 22v14h16V22h-8c0-6 3-10 8-12zM52 3C42 5 36 12 36 22v14h16V22h-8c0-6 3-10 8-12z"
      />
    </svg>
  );
}

/**
 * One large split card: the media on one side (a video with its cover and play button, or a photo
 * with a small quote badge, or an ornamental panel), the family's words on the other. The media
 * and text swap sides on every other card on wide screens; on phones the media is on top.
 */
export function TestimonialCard({
  item,
  look,
  labels,
  projectHref,
  index,
  priority = false,
}: TestimonialCardProps) {
  const name = t(item.name);
  const portrait = item.video?.portrait ?? false;
  const mediaKind = item.video ? "video" : item.photo ? "photo" : "none";
  return (
    <Reveal direction={index % 2 === 0 ? "left" : "right"} distance={40}>
      <article
        className={styles.card}
        data-flip={index % 2 === 1 ? "true" : "false"}
        data-frame={look.frame}
        data-media={mediaKind}
        aria-label={name}
      >
        <div className={styles.media} data-portrait={portrait ? "true" : "false"}>
          <div className={styles.frame}>
            {item.video ? (
              <VideoPlayer
                youtubeId={item.video.youtubeId}
                title={t(item.video.title)}
                portrait={item.video.portrait}
                duration={item.video.duration}
                cover={item.video.cover}
                fallback={look.fallback}
                priority={priority}
                pulse
                sizes="(min-width: 64rem) 45vw, 100vw"
                labels={labels.player}
              />
            ) : item.photo ? (
              <div className={styles.photo}>
                <MediaImage
                  image={item.photo}
                  alt={labels.photoAlt}
                  sizes="(min-width: 64rem) 40vw, 100vw"
                  priority={priority}
                  className={styles.image}
                />
                <span className={styles.badge} aria-hidden="true">
                  <Quote size={20} />
                </span>
              </div>
            ) : (
              <div className={styles.panel} aria-hidden="true">
                {look.fallback === "sprig" ? (
                  <SprigMark size={140} className={styles.sprig} />
                ) : (
                  <LotusLine className={styles.lotus} strokeWidth={1.4} />
                )}
              </div>
            )}
          </div>
        </div>

        <div className={styles.text}>
          <QuoteMark />
          <blockquote className={styles.quote}>
            <p>{t(item.quote)}</p>
          </blockquote>
          <footer className={styles.who}>
            <p className={styles.name}>{name}</p>
            {item.place ? <p className={styles.place}>{t(item.place)}</p> : null}
            <p className={styles.chips}>
              <span className={styles.chip}>{t(item.eventType)}</span>
              {item.isSample ? (
                <span className={`${styles.chip} ${styles.sample}`}>{labels.sample}</span>
              ) : null}
            </p>
          </footer>
          {item.story ? (
            <ReadMore
              story={t(item.story)}
              labels={{ more: labels.readMore, less: labels.readLess }}
            />
          ) : null}
          {projectHref ? (
            <Button href={projectHref} variant="secondary" arrow className={styles.project}>
              {labels.viewExperience}
            </Button>
          ) : null}
        </div>
      </article>
    </Reveal>
  );
}
