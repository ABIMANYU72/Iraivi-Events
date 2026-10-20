"use client";

import { Flower2 } from "lucide-react";
import type { CSSProperties } from "react";
import { useActiveWhenVisible } from "@/components/motion/useInViewState";
import { Container } from "@/components/ui/Container";
import { OrnamentDivider } from "@/components/ui/ornaments/OrnamentDivider";
import styles from "./PhraseStrip.module.css";

type PhraseStripProps = {
  /** Section ID from docs/Content.md, for example "z1.home.promise" */
  section: string;
  phrases: string[];
};

/**
 * A slim strip of short phrases separated by small lotus icons, with an ornament above and below.
 * The phrases light up one at a time in a slow loop (3 seconds each); the loop pauses while the
 * strip is off screen and does not exist with reduced motion. Hides when empty.
 */
export function PhraseStrip({ section, phrases }: PhraseStripProps) {
  const ref = useActiveWhenVisible<HTMLElement>();
  if (phrases.length === 0) return null;
  return (
    <section
      ref={ref}
      className={styles.strip}
      data-section={section}
      data-active="true"
      style={{ "--count": phrases.length } as CSSProperties}
    >
      <Container>
        <OrnamentDivider className={styles.divider} />
        <ul className={styles.list}>
          {phrases.map((phrase, index) => (
            <li key={phrase} style={{ "--i": index } as CSSProperties}>
              {index > 0 ? <Flower2 aria-hidden="true" size={16} className={styles.icon} /> : null}
              <span className={styles.phrase}>{phrase}</span>
            </li>
          ))}
        </ul>
        <OrnamentDivider className={styles.divider} />
      </Container>
    </section>
  );
}
