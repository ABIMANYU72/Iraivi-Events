"use client";

import type { CSSProperties } from "react";
import { GrainOverlay } from "@/components/graphics/GrainOverlay";
import { useRevealOnView } from "@/components/motion/useInViewState";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Section } from "@/components/ui/Section";
import styles from "./PromisePanel.module.css";

type PromisePanelProps = {
  /** Section ID from docs/Content.md, for example "z1.about.promise" */
  section: string;
  id: string;
  heading: string;
  items: string[];
};

/**
 * A dark maroon panel with film grain and the promises as a checklist. When the panel scrolls into
 * view the gold ticks draw one after another. With reduced motion they are simply drawn.
 */
export function PromisePanel({ section, id, heading, items }: PromisePanelProps) {
  const ref = useRevealOnView<HTMLUListElement>();
  if (items.length === 0) return null;
  return (
    <Section variant="maroon" labelledBy={id} dataSection={section} narrow className={styles.panel}>
      <GrainOverlay opacity={0.05} />
      <div className={styles.content}>
        <SectionHeader id={id} heading={heading} />
        <ul ref={ref} className={styles.list} data-state="visible">
          {items.map((item, index) => (
            <li key={item} className={styles.item} style={{ "--i": index } as CSSProperties}>
              <svg className={styles.tick} viewBox="0 0 28 28" aria-hidden="true" focusable="false">
                <circle cx="14" cy="14" r="12.5" className={styles.ring} />
                <path d="M8 14.5l4 4 8-9" pathLength={1} className={styles.check} />
              </svg>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
