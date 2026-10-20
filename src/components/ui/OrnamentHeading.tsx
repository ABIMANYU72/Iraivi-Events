"use client";

import { SplitHeading } from "@/components/motion/SplitHeading";
import { useRevealOnView } from "@/components/motion/useInViewState";
import { LotusMark } from "./ornaments/LotusMark";
import styles from "./OrnamentHeading.module.css";

type OrnamentHeadingProps = {
  level?: 1 | 2 | 3;
  id?: string;
  children: string;
  subheading?: string;
  /** Small line above the title */
  eyebrow?: string;
};

/**
 * Ornament, heading, ornament: the section title style of the Milestone Weddings zone. The gold
 * rules draw outward from the title and the title rises in word by word.
 */
export function OrnamentHeading({
  level = 2,
  id,
  children,
  subheading,
  eyebrow,
}: OrnamentHeadingProps) {
  const ref = useRevealOnView<HTMLElement>();
  return (
    <header ref={ref} className={styles.wrap} data-state="visible">
      {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
      <div className={styles.row}>
        <span className={styles.rule} data-side="left" aria-hidden="true" />
        <LotusMark size={22} className={styles.mark} />
        <SplitHeading level={level} id={id} className={styles.heading}>
          {children}
        </SplitHeading>
        <LotusMark size={22} className={styles.mark} />
        <span className={styles.rule} data-side="right" aria-hidden="true" />
      </div>
      {subheading ? <p className={styles.sub}>{subheading}</p> : null}
    </header>
  );
}
