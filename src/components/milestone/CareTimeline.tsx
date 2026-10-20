"use client";

import type { CSSProperties } from "react";
import { DiyaGlow } from "@/components/graphics/DiyaGlow";
import { useRevealOnView } from "@/components/motion/useInViewState";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Heading } from "@/components/ui/Heading";
import { Section, type SectionVariant } from "@/components/ui/Section";
import styles from "./CareTimeline.module.css";

type CareTimelineProps = {
  /** Section ID from docs/Content.md, for example "z2.services.care" */
  section: string;
  id: string;
  heading: string;
  items: Array<{ title: string; text: string }>;
  variant?: SectionVariant;
};

/**
 * Before, On the day and After on one long horizontal line with a diya at each point. The line
 * draws across as the section comes into view and the diyas light one after another. With reduced
 * motion the line is drawn and the diyas are lit from the start.
 */
export function CareTimeline({
  section,
  id,
  heading,
  items,
  variant = "sandal",
}: CareTimelineProps) {
  const ref = useRevealOnView<HTMLOListElement>();
  if (items.length === 0) return null;
  return (
    <Section variant={variant} labelledBy={id} dataSection={section}>
      <SectionHeader id={id} heading={heading} ornament />
      <ol ref={ref} className={styles.list} data-state="visible" data-count={items.length}>
        <li className={styles.line} aria-hidden="true" />
        {items.map((item, index) => (
          <li key={item.title} className={styles.point} style={{ "--i": index } as CSSProperties}>
            <span className={styles.lamp} aria-hidden="true">
              <DiyaGlow size={52} />
            </span>
            <Heading level={3}>{item.title}</Heading>
            <p>{item.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
