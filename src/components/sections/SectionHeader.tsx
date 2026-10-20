"use client";

import { OrnamentHeading } from "@/components/ui/OrnamentHeading";
import { SprigMark } from "@/components/ui/ornaments/SprigMark";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { useRevealOnView } from "@/components/motion/useInViewState";
import styles from "./SectionHeader.module.css";

type SectionHeaderProps = {
  id: string;
  heading: string;
  subheading?: string;
  /** Small line above the title, where the page has one */
  eyebrow?: string;
  level?: 1 | 2;
  align?: "start" | "center";
  /** Zone 2 style: ornament, heading, ornament */
  ornament?: boolean;
  /** Mark in the gold rule under the title: a diamond (default) or a leaf sprig (Zone 3) */
  divider?: "ornament" | "sprig";
};

/**
 * Section title: optional eyebrow, a serif title that rises in word by word, and a short gold
 * rule that draws from left to right. With reduced motion, everything is simply there.
 */
export function SectionHeader({
  id,
  heading,
  subheading,
  eyebrow,
  level = 2,
  align = "center",
  ornament = false,
  divider = "ornament",
}: SectionHeaderProps) {
  const ref = useRevealOnView<HTMLElement>();
  if (ornament) {
    return (
      <OrnamentHeading level={level} id={id} subheading={subheading} eyebrow={eyebrow}>
        {heading}
      </OrnamentHeading>
    );
  }
  return (
    <header ref={ref} className={styles.header} data-align={align} data-state="visible">
      {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
      <SplitHeading level={level} id={id} align={align}>
        {heading}
      </SplitHeading>
      {subheading ? <p className={styles.sub}>{subheading}</p> : null}
      <div className={styles.rule} aria-hidden="true">
        <span className={styles.line} />
        {divider === "sprig" ? (
          <SprigMark size={22} className={styles.mark} />
        ) : (
          <svg
            width="22"
            height="14"
            viewBox="0 0 28 16"
            fill="currentColor"
            className={styles.mark}
          >
            <path d="M14 0l4 8-4 8-4-8 4-8Z" />
            <path d="M3 8l3-3 3 3-3 3-3-3Z" opacity="0.6" />
            <path d="M19 8l3-3 3 3-3 3-3-3Z" opacity="0.6" />
          </svg>
        )}
        <span className={styles.line} />
      </div>
    </header>
  );
}
