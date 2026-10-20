"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./Gallery.module.css";

export type GalleryImage = { src: string; alt: string; caption?: string };

type GalleryProps = {
  images: GalleryImage[];
  labels: { close: string; previous: string; next: string; open: string };
  /** Number of leading thumbnails loaded eagerly (the first row); the rest are lazy */
  eagerCount?: number;
};

const FOCUSABLE = "button:not([disabled])";

/** Thumbnail grid with a keyboard-accessible lightbox. Thumbnails load lazily. */
export function Gallery({ images, labels, eagerCount = 0 }: GalleryProps) {
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const open = active !== null;

  const close = useCallback(() => {
    setActive(null);
    returnFocusRef.current?.focus();
  }, []);

  const step = useCallback(
    (delta: number) => {
      setActive((current) =>
        current === null ? null : (current + delta + images.length) % images.length,
      );
    },
    [images.length],
  );

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.stopPropagation();
      close();
    } else if (event.key === "ArrowRight") {
      step(1);
    } else if (event.key === "ArrowLeft") {
      step(-1);
    } else if (event.key === "Tab" && dialogRef.current) {
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  if (images.length === 0) return null;
  const current = active === null ? null : images[active];

  return (
    <>
      <ul className={styles.grid}>
        {images.map((image, index) => (
          <li key={image.src}>
            <button
              type="button"
              className={`image-frame ${styles.thumb}`}
              aria-label={`${labels.open}: ${image.alt}`}
              onClick={(event) => {
                returnFocusRef.current = event.currentTarget;
                setActive(index);
              }}
            >
              <Image
                src={image.src}
                alt=""
                fill
                sizes="(min-width: 64rem) 25vw, 45vw"
                loading={index < eagerCount ? "eager" : "lazy"}
                className={styles.image}
              />
            </button>
            {image.caption ? <p className={styles.caption}>{image.caption}</p> : null}
          </li>
        ))}
      </ul>
      {current ? (
        <div
          ref={dialogRef}
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          onKeyDown={onKeyDown}
        >
          <button type="button" className={styles.close} onClick={close} aria-label={labels.close}>
            <X aria-hidden="true" />
          </button>
          {images.length > 1 ? (
            <button
              type="button"
              className={`${styles.nav} ${styles.prev}`}
              onClick={() => step(-1)}
              aria-label={labels.previous}
            >
              <ChevronLeft aria-hidden="true" />
            </button>
          ) : null}
          <figure className={styles.figure}>
            <Image src={current.src} alt={current.alt} fill sizes="100vw" className={styles.full} />
            {current.caption ? (
              <figcaption className={styles.lightCaption}>{current.caption}</figcaption>
            ) : null}
          </figure>
          {images.length > 1 ? (
            <button
              type="button"
              className={`${styles.nav} ${styles.next}`}
              onClick={() => step(1)}
              aria-label={labels.next}
            >
              <ChevronRight aria-hidden="true" />
            </button>
          ) : null}
        </div>
      ) : null}
    </>
  );
}
