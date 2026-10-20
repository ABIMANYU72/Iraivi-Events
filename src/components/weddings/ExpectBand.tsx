"use client";

import type { CSSProperties } from "react";
import { useRevealOnView } from "@/components/motion/useInViewState";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Section } from "@/components/ui/Section";
import styles from "./ExpectBand.module.css";

type ExpectBandProps = {
  /** Section ID from docs/Content.md, for example "z3.works.expect" */
  section: string;
  id: string;
  heading: string;
  items: string[];
};

/**
 * The teal contrast band of the Our Works page: four large numerals (1 to 4, a list of promises, not
 * statistics) with a short line each, side by side. Each numeral's outline is drawn and then filled
 * in rose gold, one after another, when the band comes into view.
 */
export function ExpectBand({ section, id, heading, items }: ExpectBandProps) {
  const ref = useRevealOnView<HTMLOListElement>();
  if (items.length === 0) return null;
  return (
    <Section variant="secondary" labelledBy={id} dataSection={section}>
      <SectionHeader divider="sprig" id={id} heading={heading} />
      <ol ref={ref} className={styles.row} data-state="visible">
        {items.map((item, index) => (
          <li key={item} className={styles.item} style={{ "--i": index } as CSSProperties}>
            <span className={styles.numeral} aria-hidden="true">
              {index + 1}
            </span>
            <p>{item}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
