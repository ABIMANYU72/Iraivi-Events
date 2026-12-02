"use client";

import { useActiveWhenVisible } from "@/components/motion/useInViewState";
import { ManifestPicture } from "@/components/ui/ManifestPicture";
import styles from "./PhotoReel.module.css";

type PhotoReelProps = {
  photos: Array<{ file: string; alt: string }>;
};

const COLUMNS = 3;

/**
 * A window of photos that drift slowly past, in three columns that move in turn up, down and up
 * again. Each column's photos are shown twice, so the loop has no seam; the second copy is hidden
 * from assistive technology. The drift pauses while the reel is off screen and while a mouse is
 * over the card. With reduced motion it is a still arrangement of the same photos.
 */
export function PhotoReel({ photos }: PhotoReelProps) {
  const ref = useActiveWhenVisible<HTMLDivElement>();
  // Photos are dealt out one at a time, so neighbours in a column are different pictures
  const columns = Array.from({ length: Math.min(COLUMNS, photos.length) }, (_, column) =>
    photos.filter((_, index) => index % COLUMNS === column),
  );

  return (
    <div ref={ref} className={styles.reel} data-active="true">
      {columns.map((column, index) => (
        <div key={index} className={styles.column} data-column={index}>
          <div className={styles.track}>
            {[false, true].flatMap((copy) =>
              column.map((photo) => (
                <div
                  key={`${copy}-${photo.file}`}
                  className={styles.photo}
                  data-copy={copy || undefined}
                  aria-hidden={copy || undefined}
                >
                  <ManifestPicture
                    name={photo.file}
                    alt={photo.alt}
                    decorative={copy}
                    sizes="(min-width: 64rem) 12vw, 30vw"
                    fallbackRatio="3 / 4"
                  />
                </div>
              )),
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
