"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { LotusLine } from "@/components/graphics/LotusLine";
import { SprigMark } from "@/components/ui/ornaments/SprigMark";
import type { MediaImage } from "@/lib/media/manifest";
import { youtubeEmbedUrl, youtubeWatchUrl } from "@/lib/youtube";
import styles from "./VideoPlayer.module.css";

export type VideoPlayerLabels = {
  /** Accessible name of the cover button is `${play}: ${title}` */
  play: string;
  watchOnYoutube: string;
};

export type VideoPlayerProps = {
  youtubeId: string;
  title: string;
  /** From a Shorts link: 9:16 */
  portrait?: boolean;
  /** For example "2:35" */
  duration?: string;
  cover?: MediaImage;
  /** The drawing on the ornamental panel shown when there is no cover */
  fallback?: "lotus" | "sprig";
  /** Load the cover eagerly (the first card on a page) */
  priority?: boolean;
  /** next/image sizes for the cover */
  sizes?: string;
  /** Give the play button one soft pulse the first time the player scrolls into view */
  pulse?: boolean;
  labels: VideoPlayerLabels;
  className?: string;
};

/** Sent on window when a video starts, so any other playing video returns to its cover. */
export const VIDEO_PLAY_EVENT = "iraivi:video-play";

/**
 * A YouTube video shown as a cover with a play button. Nothing from YouTube loads until the
 * cover is clicked; then the cover is swapped for a privacy-enhanced (youtube-nocookie) iframe and
 * focus moves to it. Only one video plays at a time on a page.
 */
export function VideoPlayer({
  youtubeId,
  title,
  portrait = false,
  duration,
  cover,
  fallback = "lotus",
  priority = false,
  sizes = "(min-width: 64rem) 40vw, 100vw",
  pulse = false,
  labels,
  className,
}: VideoPlayerProps) {
  const uid = useId();
  const [playing, setPlaying] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [pulsing, setPulsing] = useState(false);

  // Another player started: go back to the cover
  useEffect(() => {
    const onOtherPlay = (event: Event) => {
      if ((event as CustomEvent<string>).detail !== uid) setPlaying(false);
    };
    window.addEventListener(VIDEO_PLAY_EVENT, onOtherPlay);
    return () => window.removeEventListener(VIDEO_PLAY_EVENT, onOtherPlay);
  }, [uid]);

  // Move focus to the player once it has replaced the cover
  useEffect(() => {
    if (playing) iframeRef.current?.focus();
  }, [playing]);

  // One soft pulse of the play button the first time the player is seen
  useEffect(() => {
    const node = frameRef.current;
    if (!pulse || !node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setPulsing(true);
          observer.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [pulse]);

  function play() {
    window.dispatchEvent(new CustomEvent<string>(VIDEO_PLAY_EVENT, { detail: uid }));
    setPlaying(true);
  }

  const isSvg = cover?.src.endsWith(".svg") ?? false;

  return (
    <div
      className={`${styles.player} ${className ?? ""}`}
      data-ratio={portrait ? "portrait" : "landscape"}
    >
      <div ref={frameRef} className={styles.frame}>
        {playing ? (
          <iframe
            ref={iframeRef}
            className={styles.iframe}
            src={youtubeEmbedUrl(youtubeId)}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button
            type="button"
            className={styles.cover}
            aria-label={`${labels.play}: ${title}`}
            onClick={play}
          >
            {cover ? (
              <Image
                src={cover.src}
                alt=""
                fill
                sizes={sizes}
                priority={priority}
                loading={priority ? undefined : "lazy"}
                unoptimized={isSvg}
                {...(cover.blur ? { placeholder: "blur" as const, blurDataURL: cover.blur } : {})}
                className={styles.image}
              />
            ) : (
              <span className={styles.panel} aria-hidden="true">
                {fallback === "sprig" ? (
                  <SprigMark size={96} className={styles.graphic} />
                ) : (
                  <LotusLine className={styles.graphic} />
                )}
              </span>
            )}
            <span className={styles.shade} aria-hidden="true" />
            <svg
              className={styles.play}
              data-pulse={pulsing ? "true" : "false"}
              viewBox="0 0 68 48"
              aria-hidden="true"
              focusable="false"
            >
              <rect width="68" height="48" rx="12" className={styles.playBack} />
              <path d="M27 14l20 10-20 10z" className={styles.playTriangle} />
            </svg>
            <span className={styles.title}>{title}</span>
            {/* The duration is drawn from an attribute (CSS content): it is not part of the button's name */}
            {duration ? (
              <span className={styles.duration} aria-hidden="true" data-duration={duration} />
            ) : null}
          </button>
        )}
      </div>
      <a
        className={styles.watch}
        href={youtubeWatchUrl(youtubeId)}
        target="_blank"
        rel="noopener noreferrer"
      >
        {labels.watchOnYoutube}
        <span className={styles.visuallyHidden}>{`: ${title}`}</span>
      </a>
    </div>
  );
}
