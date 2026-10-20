"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import type { CSSProperties } from "react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import styles from "./Gallery.module.css";

export type GalleryImage = { src: string; alt: string; caption?: string };

type GalleryProps = {
  images: GalleryImage[];
  labels: { close: string; previous: string; next: string; open: string };
  /** Number of leading thumbnails loaded eagerly (the first row); the rest are lazy */
  eagerCount?: number;
  /** "masonry": columns with varied crop heights, for the Zone 2 gallery */
  layout?: "grid" | "masonry";
  /** Small number badge on each thumbnail */
  numbered?: boolean;
  /**
   * "rich": the picture grows from its thumbnail when the lightbox opens, a "3 / 25" counter shows,
   * and a swipe on a touch screen moves to the next picture.
   */
  lightbox?: "plain" | "rich";
};

type Origin = { x: number; y: number; width: number; height: number };

const FOCUSABLE = "button:not([disabled])";

/** Thumbnail grid with a keyboard-accessible lightbox. Thumbnails load lazily. */
export function Gallery({
  images,
  labels,
  eagerCount = 0,
  layout = "grid",
  numbered = false,
  lightbox = "plain",
}: GalleryProps) {
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const originRef = useRef<Origin | null>(null);
  const figureRef = useRef<HTMLElement>(null);
  const swipeStart = useRef<number | null>(null);
  const open = active !== null;
  const rich = lightbox === "rich";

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

  // Rich lightbox: start the picture at its thumbnail's place and size, then let CSS move it to the centre
  useLayoutEffect(() => {
    const figure = figureRef.current;
    const origin = originRef.current;
    if (!open || !rich || !figure || !origin) return;
    originRef.current = null;
    const box = figure.getBoundingClientRect();
    if (box.width === 0 || box.height === 0) return;
    figure.style.setProperty(
      "--from-x",
      `${origin.x + origin.width / 2 - (box.x + box.width / 2)}px`,
    );
    figure.style.setProperty(
      "--from-y",
      `${origin.y + origin.height / 2 - (box.y + box.height / 2)}px`,
    );
    figure.style.setProperty("--from-scale", String(Math.min(1, origin.width / box.width)));
    figure.dataset.grow = "true";
  }, [open, rich]);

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
      <ul className={styles.grid} data-layout={layout}>
        {images.map((image, index) => (
          <li key={image.src} style={{ "--i": index } as CSSProperties}>
            <button
              type="button"
              className={`image-frame ${styles.thumb}`}
              aria-label={`${labels.open}: ${image.alt}`}
              onClick={(event) => {
                returnFocusRef.current = event.currentTarget;
                const box = event.currentTarget.getBoundingClientRect();
                originRef.current = { x: box.x, y: box.y, width: box.width, height: box.height };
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
            {numbered ? (
              <span className={styles.badge} aria-hidden="true">
                {index + 1}
              </span>
            ) : null}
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
          <figure
            ref={figureRef}
            className={styles.figure}
            onPointerDown={(event) => {
              if (rich && event.pointerType === "touch") swipeStart.current = event.clientX;
            }}
            onPointerUp={(event) => {
              const start = swipeStart.current;
              swipeStart.current = null;
              if (start === null) return;
              const delta = event.clientX - start;
              if (Math.abs(delta) > 50) step(delta < 0 ? 1 : -1);
            }}
            onPointerCancel={() => {
              swipeStart.current = null;
            }}
          >
            <Image src={current.src} alt={current.alt} fill sizes="100vw" className={styles.full} />
            {current.caption ? (
              <figcaption className={styles.lightCaption}>{current.caption}</figcaption>
            ) : null}
            {rich && active !== null ? (
              <p className={styles.counter} aria-hidden="true">
                {active + 1} / {images.length}
              </p>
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
