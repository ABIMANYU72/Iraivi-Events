"use client";

import type { CSSProperties } from "react";
import { useRevealOnView } from "@/components/motion/useInViewState";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Container } from "@/components/ui/Container";
import { WaveBand } from "@/components/ui/ornaments/WaveBand";
import styles from "./ApproachBlock.module.css";

type ApproachBlockProps = {
  /** Section ID from docs/Content.md, for example "z1.home.approach" */
  section: string;
  id: string;
  heading: string;
  text: string;
  /** Three short side notes, shown with large gold numerals */
  notes: string[];
};

/**
 * Editorial two-column block: the heading and a large serif paragraph on the left, three side notes
 * with big gold numerals on the right, joined by a thin gold line that draws as the block scrolls
 * into view. The notes appear one after another.
 */
export function ApproachBlock({ section, id, heading, text, notes }: ApproachBlockProps) {
  const ref = useRevealOnView<HTMLDivElement>();
  return (
    <section className={styles.block} aria-labelledby={id} data-section={section}>
      <div className={styles.wave} aria-hidden="true">
        <WaveBand variant="soft" />
      </div>
      <Container>
        <div ref={ref} className={styles.grid} data-state="visible">
          <div className={styles.lead}>
            <SplitHeading level={2} id={id}>
              {heading}
            </SplitHeading>
            <p className={styles.quote}>{text}</p>
          </div>
          <ol className={styles.notes}>
            <li className={styles.line} aria-hidden="true" />
            {notes.map((note, index) => (
              <li key={note} className={styles.note} style={{ "--i": index } as CSSProperties}>
                <span className={styles.numeral} aria-hidden="true">
                  {index + 1}
                </span>
                <span>{note}</span>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
