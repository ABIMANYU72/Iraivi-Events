"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { MediaImage } from "@/components/gallery/MediaImage";
import { prefersReducedMotion } from "@/components/motion/motionPreferences";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Section, type SectionVariant } from "@/components/ui/Section";
import styles from "./CelebrationSpotlight.module.css";

export type SpotlightItem = {
  id: string;
  href: string;
  title: string;
  /** Small line above the title, for example the kind of celebration */
  eyebrow: string;
  summary: string;
  image: { src: string; width: number; height: number };
  alt: string;
};

type CelebrationSpotlightProps = {
  section: string;
  id?: string;
  heading: string;
  subheading?: string;
  items: SpotlightItem[];
  readLabel: string;
  linkLabel: string;
  href: string;
  labels: { previous: string; next: string; pause: string; play: string };
  variant?: SectionVariant;
  /** Milliseconds each celebration stays in the spotlight (default 5000) */
  intervalMs?: number;
};

/**
 * One celebration at a time in the spotlight: the couple's whole photo (never cropped, set on a
 * soft blurred copy of itself) beside its title, summary and link, with a strip of small photos
 * to choose from. It changes by itself every few seconds, with a thin bar showing the time left,
 * and stops while the mouse or keyboard is on it, after the visitor picks one, and with reduced
 * motion. (Zone 3 shows its celebrations as a row of arches.)
 */
export function CelebrationSpotlight({
  section,
  id = "celebrations-heading",
  heading,
  subheading,
  items,
  readLabel,
  linkLabel,
  href,
  labels,
  variant = "sandal",
  intervalMs = 5000,
}: CelebrationSpotlightProps) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const hoverRef = useRef(false);
  const visibleRef = useRef(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const count = items.length;

  useEffect(() => {
    // Read once after mount: the preference is not known while rendering on the server
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPlaying(!prefersReducedMotion() && count > 1);
  }, [count]);

  // Move on every few seconds (a pick by the visitor restarts the count and the progress bar)
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      if (hoverRef.current || !visibleRef.current || document.hidden) return;
      setActive((value) => (value + 1) % count);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [playing, active, count, intervalMs]);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      visibleRef.current = Boolean(entry?.isIntersecting);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  if (count === 0) return null;
  const item = items[active] ?? items[0]!;

  function pick(index: number) {
    setPlaying(false);
    setActive((index + count) % count);
  }

  return (
    <Section variant={variant} labelledBy={id} dataSection={section}>
      <SectionHeader id={id} heading={heading} subheading={subheading} />
      <div
        ref={rootRef}
        className={styles.stage}
        role="region"
        aria-roledescription="carousel"
        aria-labelledby={id}
        onMouseEnter={() => (hoverRef.current = true)}
        onMouseLeave={() => (hoverRef.current = false)}
        onFocusCapture={() => (hoverRef.current = true)}
        onBlurCapture={() => (hoverRef.current = false)}
      >
        <article
          key={item.id}
          className={styles.feature}
          aria-live={playing ? "off" : "polite"}
          aria-roledescription="slide"
        >
          <div className={styles.photoFrame}>
            <MediaImage image={item.image} alt="" fill sizes="40vw" className={styles.backdrop} />
            <MediaImage
              image={item.image}
              alt={item.alt}
              fill
              priority={active === 0}
              sizes="(min-width: 64rem) 36vw, 90vw"
              className={styles.photo}
            />
          </div>
          <div className={styles.copy}>
            <p className={styles.eyebrow}>{item.eyebrow}</p>
            <h3 className={styles.title}>{item.title}</h3>
            <p className={styles.summary}>{item.summary}</p>
            <Link href={item.href} className={styles.link}>
              {readLabel}
              <span className={styles.visually}>: {item.title}</span>
            </Link>
          </div>
        </article>
        {playing ? (
          <div className={styles.bar} aria-hidden="true">
            <span key={`${item.id}-${active}`} style={{ animationDuration: `${intervalMs}ms` }} />
          </div>
        ) : null}
        <div className={styles.strip}>
          <button
            type="button"
            className={styles.arrow}
            aria-label={labels.previous}
            onClick={() => pick(active - 1)}
          >
            <ChevronLeft aria-hidden="true" size={22} />
          </button>
          <ul className={styles.thumbs}>
            {items.map((entry, index) => (
              <li key={entry.id}>
                <button
                  type="button"
                  className={styles.thumb}
                  aria-label={entry.title}
                  aria-current={index === active ? "true" : undefined}
                  onClick={() => pick(index)}
                >
                  <MediaImage
                    image={entry.image}
                    alt=""
                    fill
                    sizes="72px"
                    quality={60}
                    className={styles.thumbImage}
                  />
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className={styles.arrow}
            aria-label={labels.next}
            onClick={() => pick(active + 1)}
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
      </div>
      <div className={styles.more}>
        <Button href={href} variant="secondary" arrow>
          {linkLabel}
        </Button>
      </div>
    </Section>
  );
}
