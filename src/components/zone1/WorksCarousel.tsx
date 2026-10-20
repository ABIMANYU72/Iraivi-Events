"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { prefersReducedMotion } from "@/components/motion/motionPreferences";
import styles from "./WorksCarousel.module.css";

type WorksCarouselProps = {
  /** id of the heading that names the carousel */
  labelledBy: string;
  /** One element per slide */
  slides: ReactNode[];
  labels: {
    previous: string;
    next: string;
    pause: string;
    play: string;
    /** For the dots, with {n} replaced by the slide number, for example "Go to slide {n}" */
    goTo: string;
  };
  /** Milliseconds between slides when it plays by itself (default 5000) */
  intervalMs?: number;
};

/**
 * A horizontal snap-scroll carousel: arrows, dots, a pause button, and an active slide that grows
 * slightly. It plays by itself every few seconds, and stops for good as soon as the visitor uses an
 * arrow, a dot or the pause button; it also pauses while the mouse or keyboard focus is on it, while
 * it is off screen, and always with reduced motion. Built on CSS scroll snap, so it works by touch
 * and keyboard without a carousel library.
 */
export function WorksCarousel({
  labelledBy,
  slides,
  labels,
  intervalMs = 5000,
}: WorksCarouselProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const hoverRef = useRef(false);
  const visibleRef = useRef(true);
  const activeRef = useRef(0);

  const goTo = useCallback((index: number, smooth = true) => {
    const track = trackRef.current;
    const slide = track?.children[index] as HTMLElement | undefined;
    if (!track || !slide) return;
    track.scrollTo({
      left: slide.offsetLeft - track.offsetLeft,
      behavior: smooth && !prefersReducedMotion() ? "smooth" : "auto",
    });
  }, []);

  // Which slide is showing, from the scroll position
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const items = Array.from(track.children) as HTMLElement[];
      const center = track.scrollLeft + track.clientWidth / 2;
      let best = 0;
      let bestDistance = Infinity;
      items.forEach((item, index) => {
        const distance = Math.abs(
          item.offsetLeft - track.offsetLeft + item.offsetWidth / 2 - center,
        );
        if (distance < bestDistance) {
          best = index;
          bestDistance = distance;
        }
      });
      activeRef.current = best;
      setActive(best);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Automatic play: only without reduced motion, and only until the visitor takes over
  useEffect(() => {
    // Read once after mount: the preference is not known while rendering on the server
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPlaying(!prefersReducedMotion() && slides.length > 1);
  }, [slides.length]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      if (hoverRef.current || !visibleRef.current || document.hidden) return;
      goTo((activeRef.current + 1) % slides.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [playing, goTo, slides.length, intervalMs]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      visibleRef.current = Boolean(entry?.isIntersecting);
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  function manual(index: number) {
    setPlaying(false);
    goTo(index);
  }

  const last = slides.length - 1;
  return (
    <div
      className={styles.carousel}
      role="region"
      aria-roledescription="carousel"
      aria-labelledby={labelledBy}
      onMouseEnter={() => (hoverRef.current = true)}
      onMouseLeave={() => (hoverRef.current = false)}
      onFocusCapture={() => (hoverRef.current = true)}
      onBlurCapture={() => (hoverRef.current = false)}
    >
      <ul ref={trackRef} className={styles.track} aria-live={playing ? "off" : "polite"}>
        {slides.map((slide, index) => (
          <li
            key={index}
            className={styles.slide}
            data-active={index === active}
            aria-roledescription="slide"
          >
            {slide}
          </li>
        ))}
      </ul>
      {slides.length > 1 ? (
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.arrow}
            aria-label={labels.previous}
            onClick={() => manual(active === 0 ? last : active - 1)}
          >
            <ChevronLeft aria-hidden="true" size={22} />
          </button>
          <div className={styles.dots}>
            {slides.map((_, index) => (
              <button
                key={index}
                type="button"
                className={styles.dot}
                aria-label={labels.goTo.replace("{n}", String(index + 1))}
                aria-current={index === active ? "true" : undefined}
                onClick={() => manual(index)}
              />
            ))}
          </div>
          <button
            type="button"
            className={styles.arrow}
            aria-label={labels.next}
            onClick={() => manual(active === last ? 0 : active + 1)}
          >
            <ChevronRight aria-hidden="true" size={22} />
          </button>
          <button
            type="button"
            className={styles.arrow}
            aria-label={playing ? labels.pause : labels.play}
            aria-pressed={playing}
            onClick={() => setPlaying((value) => !value)}
          >
            {playing ? (
              <Pause aria-hidden="true" size={18} />
            ) : (
              <Play aria-hidden="true" size={18} />
            )}
          </button>
        </div>
      ) : null}
    </div>
  );
}
