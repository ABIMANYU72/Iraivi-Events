import { Camera, Play } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { LotusLine } from "@/components/graphics/LotusLine";
import { SprigMark } from "@/components/ui/ornaments/SprigMark";
import type { MediaImage as MediaImageData } from "@/lib/media/manifest";
import { MediaImage } from "./MediaImage";
import type { ZoneLook } from "./zones";
import styles from "./AlbumCard.module.css";

export type AlbumCardData = {
  slug: string;
  href: string;
  title: string;
  eventType: string;
  /** Already formatted, for example "Mar 2026" */
  date?: string;
  cover?: MediaImageData;
  photos: number;
  videos: number;
  /** True when the album belongs to a case study */
  project: boolean;
  sample: boolean;
};

export type AlbumCardLabels = {
  photoCount: string;
  videoCount: string;
  project: string;
  sample: string;
};

type AlbumCardProps = {
  album: AlbumCardData;
  labels: AlbumCardLabels;
  look: ZoneLook;
  /** Load the cover eagerly (the first card on the page) */
  priority?: boolean;
  headingLevel?: 2 | 3;
};

/** Keeps very tall or very wide covers from breaking the masonry rhythm. */
function ratioOf(cover: MediaImageData | undefined): number {
  if (!cover) return 4 / 3;
  return Math.min(1.5, Math.max(0.75, cover.width / cover.height));
}

/**
 * One album: cover, title, event type, month and year, and the photo and video counters. The whole
 * card is one link to the album page. The index shows counters only, never players.
 */
export function AlbumCard({
  album,
  labels,
  look,
  priority = false,
  headingLevel = 3,
}: AlbumCardProps) {
  const Heading = `h${headingLevel}` as const;
  return (
    <article className={styles.card} data-frame={look.frame}>
      <Link href={album.href} className={styles.link}>
        <div
          className={styles.cover}
          style={{ aspectRatio: String(ratioOf(album.cover)) } as CSSProperties}
        >
          {album.cover ? (
            <MediaImage
              image={album.cover}
              alt=""
              fill
              priority={priority}
              sizes="(min-width: 64rem) 30vw, (min-width: 40rem) 45vw, 100vw"
              className={styles.image}
            />
          ) : (
            <span className={styles.panel} aria-hidden="true">
              {look.fallback === "sprig" ? (
                <SprigMark size={72} className={styles.graphicSprig} />
              ) : (
                <LotusLine className={styles.graphic} />
              )}
            </span>
          )}
          {album.project ? (
            <span className={`${styles.badge} ${styles.project}`}>{labels.project}</span>
          ) : null}
          {album.sample ? (
            <span className={`${styles.badge} ${styles.sample}`}>{labels.sample}</span>
          ) : null}
        </div>
        <div className={styles.body}>
          <Heading className={styles.title}>{album.title}</Heading>
          <p className={styles.meta}>
            {album.eventType}
            {album.date ? <span className={styles.date}>{` · ${album.date}`}</span> : null}
          </p>
          <ul className={styles.counters}>
            {album.photos > 0 ? (
              <li>
                <Camera aria-hidden="true" size={16} />
                {labels.photoCount}
              </li>
            ) : null}
            {album.videos > 0 ? (
              <li>
                <Play aria-hidden="true" size={16} />
                {labels.videoCount}
              </li>
            ) : null}
          </ul>
        </div>
      </Link>
    </article>
  );
}
