"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { prefersReducedMotion } from "@/components/motion/motionPreferences";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Section, type SectionVariant } from "@/components/ui/Section";
import { KolamTile } from "@/components/graphics/KolamTile";
import styles from "./QuoteSlider.module.css";

export type Quote = {
  quote: string;
  author: string;
  context?: string;
  /** A round photo of the family beside the words (Zone 2) */
  photo?: ReactNode;
};

type QuoteSliderProps = {
  section: string;
  heading: string;
  items: Quote[];
  labels: { previous: string; next: string; pause: string; play: string };
  variant?: SectionVariant;
  subheading?: string;
  /** Zone 2 headings carry lotus ornaments */
  ornament?: boolean;
  /** "fade" cross-fades (Zone 1); "slide" moves each quote in from the side (Zone 2) */
  transition?: "fade" | "slide";
  /** Section heading id */
  headingId?: string;
};

/**
 * One large quote at a time with a giant quotation mark behind it. The quotes cross-fade every
 * 6 seconds, pause while the mouse or keyboard focus is on the slider, and stop for good once the
 * visitor uses an arrow or the pause button; never move by themselves with reduced motion. Hides
 * when there are no testimonials.
 */
export function QuoteSlider({
  section,
  heading,
  items,
  labels,
  variant = "sandal",
  subheading,
  ornament = false,
  transition = "fade",
  headingId = "testimonials-heading",
}: QuoteSliderProps) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const hover = useRef(false);

  useEffect(() => {
    // Read once after mount: the motion preference is not known while rendering on the server
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPlaying(!prefersReducedMotion() && items.length > 1);
  }, [items.length]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      if (!hover.current && !document.hidden) setIndex((i) => (i + 1) % items.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [playing, items.length]);

  if (items.length === 0) return null;
  const step = (delta: number) => {
    setPlaying(false);
    setIndex((i) => (i + delta + items.length) % items.length);
  };

  return (
    <Section variant={variant} labelledBy={headingId} dataSection={section} narrow>
      <KolamTile opacity={0.05} />
      <SectionHeader id={headingId} heading={heading} subheading={subheading} ornament={ornament} />
      <div
        className={styles.slider}
        role="region"
        aria-roledescription="carousel"
        aria-labelledby={headingId}
        onMouseEnter={() => (hover.current = true)}
        onMouseLeave={() => (hover.current = false)}
        onFocusCapture={() => (hover.current = true)}
        onBlurCapture={() => (hover.current = false)}
      >
        <span className={styles.mark} aria-hidden="true">
          &ldquo;
        </span>
        <div
          className={styles.stack}
          data-transition={transition}
          aria-live={playing ? "off" : "polite"}
        >
          {items.map((item, i) => (
            <figure
              key={item.author}
              className={styles.quote}
              data-active={i === index}
              aria-hidden={i === index ? undefined : true}
              {...(i === index ? {} : { inert: true })}
            >
              {item.photo ? (
                <div className={styles.photo}>
                  <span className={styles.ring} aria-hidden="true" />
                  {item.photo}
                </div>
              ) : null}
              <blockquote>{item.quote}</blockquote>
              <figcaption>
                <strong>{item.author}</strong>
                {item.context ? <span>{item.context}</span> : null}
              </figcaption>
            </figure>
          ))}
        </div>
        {items.length > 1 ? (
          <div className={styles.controls}>
            <button
              type="button"
              className={styles.button}
              aria-label={labels.previous}
              onClick={() => step(-1)}
            >
              <ChevronLeft aria-hidden="true" size={22} />
            </button>
            <button
              type="button"
              className={styles.button}
              aria-label={labels.next}
              onClick={() => step(1)}
            >
              <ChevronRight aria-hidden="true" size={22} />
            </button>
            <button
              type="button"
              className={styles.button}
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
    </Section>
  );
}
