"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useRef, type CSSProperties } from "react";
import { MediaImage } from "./MediaImage";
import { VideoPlayer, type VideoPlayerLabels } from "./VideoPlayer";
import type { MediaImage as MediaImageData } from "@/lib/media/manifest";
import styles from "./Lightbox.module.css";

export type LightboxPhoto = MediaImageData & { alt: string; caption?: string };

/** A video in the viewer: its cover and play button, never an iframe until the play click. */
export type LightboxVideo = {
  kind: "video";
  alt: string;
  caption?: string;
  youtubeId: string;
  title: string;
  portrait?: boolean;
  duration?: string;
  cover?: MediaImageData;
};

/** A photo, or a video (told apart by `kind: "video"`). */
export type LightboxItem = LightboxPhoto | LightboxVideo;

const isVideo = (item: LightboxItem): item is LightboxVideo =>
  "kind" in item && item.kind === "video";

/** What the viewer needs to draw a video */
export type LightboxPlayer = { labels: VideoPlayerLabels; fallback: "lotus" | "sprig" };

export type LightboxLabels = { close: string; previous: string; next: string };

/** Where the thumbnail was, so the picture can grow out of it */
export type LightboxOrigin = { x: number; y: number; width: number; height: number };

type LightboxProps = {
  photos: LightboxItem[];
  /** Needed when `photos` has videos */
  player?: LightboxPlayer;
  /** The photo shown */
  index: number;
  labels: LightboxLabels;
  origin?: LightboxOrigin | null;
  onIndexChange: (index: number) => void;
  /** The opener moves focus back to the thumbnail */
  onClose: () => void;
};

const FOCUSABLE = "button:not([disabled])";
const SWIPE_DISTANCE = 50;

/**
 * Full-screen photo viewer. Arrow keys and swipes move between photos, Esc closes, Tab stays inside
 * the viewer, the picture grows out of its thumbnail (where the browser allows), the caption and a
 * "3 / 25" counter sit below, and the next photo is fetched ahead of time.
 */
export function Lightbox({
  photos,
  player,
  index,
  labels,
  origin,
  onIndexChange,
  onClose,
}: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const figureRef = useRef<HTMLElement>(null);
  const swipeStart = useRef<number | null>(null);
  const originRef = useRef<LightboxOrigin | null | undefined>(origin);
  const count = photos.length;
  const current = photos[index];
  const upcoming = count > 1 ? photos[(index + 1) % count] : undefined;
  // Only a photo is fetched ahead of time
  const next = upcoming && !isVideo(upcoming) ? upcoming : undefined;

  const step = useCallback(
    (delta: number) => onIndexChange((index + delta + count) % count),
    [count, index, onIndexChange],
  );

  // Lock the page behind, and take focus into the viewer
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  // Start the first picture at its thumbnail's place and size, then let CSS move it to the centre
  useLayoutEffect(() => {
    const figure = figureRef.current;
    const from = originRef.current;
    originRef.current = null;
    if (!figure || !from) return;
    const box = figure.getBoundingClientRect();
    if (box.width === 0 || box.height === 0) return;
    figure.style.setProperty("--from-x", `${from.x + from.width / 2 - (box.x + box.width / 2)}px`);
    figure.style.setProperty(
      "--from-y",
      `${from.y + from.height / 2 - (box.y + box.height / 2)}px`,
    );
    figure.style.setProperty("--from-scale", String(Math.min(1, from.width / box.width)));
    figure.dataset.grow = "true";
  }, []);

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.stopPropagation();
      onClose();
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

  if (!current) return null;

  return (
    <div
      ref={dialogRef}
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label={current.alt}
      onKeyDown={onKeyDown}
    >
      <button type="button" className={styles.close} onClick={onClose} aria-label={labels.close}>
        <X aria-hidden="true" />
      </button>
      {count > 1 ? (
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
          if (event.pointerType === "touch") swipeStart.current = event.clientX;
        }}
        onPointerUp={(event) => {
          const start = swipeStart.current;
          swipeStart.current = null;
          if (start === null) return;
          const delta = event.clientX - start;
          if (Math.abs(delta) > SWIPE_DISTANCE) step(delta < 0 ? 1 : -1);
        }}
        onPointerCancel={() => {
          swipeStart.current = null;
        }}
      >
        <div className={styles.picture}>
          {isVideo(current) && player ? (
            <div
              className={styles.videoBox}
              data-ratio={current.portrait ? "portrait" : "landscape"}
            >
              <VideoPlayer
                key={current.youtubeId}
                youtubeId={current.youtubeId}
                title={current.title}
                portrait={current.portrait}
                duration={current.duration}
                cover={current.cover}
                fallback={player.fallback}
                priority
                sizes="(min-width: 64rem) 70vw, 100vw"
                labels={player.labels}
              />
            </div>
          ) : !isVideo(current) ? (
            <div
              className={styles.frame}
              style={{ "--ar": `${current.width} / ${current.height}` } as CSSProperties}
            >
              <div className={styles.inner}>
                <MediaImage
                  image={current}
                  alt={current.alt}
                  fill
                  sizes="100vw"
                  priority
                  className={styles.full}
                />
              </div>
            </div>
          ) : null}
        </div>
        <figcaption className={styles.caption}>
          {current.caption ? <span className={styles.plaque}>{current.caption}</span> : null}
          <span className={styles.counter} data-testid="lightbox-counter">
            {index + 1} / {count}
          </span>
        </figcaption>
      </figure>
      {count > 1 ? (
        <button
          type="button"
          className={`${styles.nav} ${styles.nextButton}`}
          onClick={() => step(1)}
          aria-label={labels.next}
        >
          <ChevronRight aria-hidden="true" />
        </button>
      ) : null}
      {next ? (
        <div className={styles.preload} aria-hidden="true">
          <MediaImage image={next} alt="" fill sizes="100vw" className={styles.full} />
        </div>
      ) : null}
    </div>
  );
}
