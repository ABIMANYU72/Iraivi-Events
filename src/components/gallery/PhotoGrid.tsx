"use client";

import { useRef, useState, type CSSProperties } from "react";
import { Lightbox, type LightboxLabels, type LightboxOrigin, type LightboxPhoto } from "./Lightbox";
import { MediaImage } from "./MediaImage";
import styles from "./PhotoGrid.module.css";

export type PhotoGridLabels = LightboxLabels & {
  /** Prefix of each thumbnail's accessible name: "Open photo: <alt>" */
  open: string;
};

type PhotoGridProps = {
  photos: LightboxPhoto[];
  labels: PhotoGridLabels;
  /** How many thumbnails (the first row) load eagerly; the rest are lazy */
  eagerCount?: number;
  /** Frame style of the thumbnails */
  frame?: "rounded" | "scallop" | "arch";
};

/**
 * A masonry of thumbnails that opens the shared Lightbox. Each thumbnail has its real ratio, from
 * the manifest, so nothing shifts as the pictures load.
 */
export function PhotoGrid({ photos, labels, eagerCount = 2, frame = "rounded" }: PhotoGridProps) {
  const [active, setActive] = useState<number | null>(null);
  // Where the thumbnail was when it was opened, so the lightbox can grow out of it
  const [origin, setOrigin] = useState<LightboxOrigin | null>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  function close() {
    setActive(null);
    returnFocus.current?.focus();
  }

  if (photos.length === 0) return null;
  return (
    <>
      <ul className={styles.grid} data-frame={frame}>
        {photos.map((photo, index) => (
          <li
            key={photo.src}
            data-first={index < 4 ? "true" : "false"}
            style={{ "--i": Math.min(index, 12) } as CSSProperties}
          >
            <button
              type="button"
              className={styles.thumb}
              style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
              aria-label={`${labels.open}: ${photo.alt}`}
              onClick={(event) => {
                returnFocus.current = event.currentTarget;
                const box = event.currentTarget.getBoundingClientRect();
                setOrigin({ x: box.x, y: box.y, width: box.width, height: box.height });
                setActive(index);
              }}
            >
              <MediaImage
                image={photo}
                alt=""
                fill
                priority={index === 0}
                eager={index < eagerCount}
                quality={60}
                sizes="(min-width: 64rem) 30vw, 50vw"
                className={styles.image}
              />
            </button>
            {photo.caption ? <p className={styles.caption}>{photo.caption}</p> : null}
          </li>
        ))}
      </ul>
      {active !== null ? (
        <Lightbox
          photos={photos}
          index={active}
          labels={labels}
          origin={origin}
          onIndexChange={setActive}
          onClose={close}
        />
      ) : null}
    </>
  );
}
