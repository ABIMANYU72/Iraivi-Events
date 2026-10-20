"use client";

import type { CSSProperties } from "react";
import { useRevealOnView } from "@/components/motion/useInViewState";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Section, type SectionVariant } from "@/components/ui/Section";
import styles from "./PlanningNotes.module.css";

type PlanningNotesProps = {
  /** Section ID from docs/Content.md, for example "z3.home.planning-notes" */
  section: string;
  id: string;
  heading: string;
  items: string[];
  variant?: SectionVariant;
};

/**
 * "Things we help you think through" as a page from a wedding planner's notebook: ruled lines, a
 * stitched edge and a rose-gold pin, with the items in two columns. Each item has a hand-drawn tick
 * that draws itself, one after another, when the page comes into view.
 */
export function PlanningNotes({
  section,
  id,
  heading,
  items,
  variant = "sandal",
}: PlanningNotesProps) {
  const ref = useRevealOnView<HTMLUListElement>();
  if (items.length === 0) return null;
  return (
    <Section variant={variant} labelledBy={id} dataSection={section}>
      <SectionHeader divider="sprig" id={id} heading={heading} />
      <div className={styles.page}>
        <span className={styles.pin} aria-hidden="true" />
        <ul ref={ref} className={styles.list} data-state="visible">
          {items.map((item, index) => (
            <li key={item} className={styles.item} style={{ "--i": index } as CSSProperties}>
              <svg className={styles.tick} viewBox="0 0 28 28" aria-hidden="true" focusable="false">
                <path d="M4 15c3 1 5 4 7 8 3-9 8-15 14-19" pathLength={1} />
              </svg>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
