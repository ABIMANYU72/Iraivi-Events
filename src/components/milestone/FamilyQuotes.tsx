import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Section, type SectionVariant } from "@/components/ui/Section";
import styles from "./FamilyQuotes.module.css";

export type FamilyQuote = { quote: string; author: string; photo: ReactNode };

type FamilyQuotesProps = {
  /** Section ID from docs/Content.md, for example "z2.works.families" */
  section: string;
  id?: string;
  heading: string;
  items: FamilyQuote[];
  variant?: SectionVariant;
};

/**
 * The families' words as quote cards with a round photo, in two staggered rows (the second column
 * sits lower). Each card floats in with a slight turn that settles. Hides when there are none.
 */
export function FamilyQuotes({
  section,
  id = "testimonials-heading",
  heading,
  items,
  variant = "ivory",
}: FamilyQuotesProps) {
  if (items.length === 0) return null;
  return (
    <Section variant={variant} labelledBy={id} dataSection={section}>
      <SectionHeader id={id} heading={heading} ornament />
      <ul className={styles.grid}>
        {items.map((item, index) => (
          <Reveal
            key={item.author}
            as="li"
            direction="tilt"
            delay={(index % 2) * 140}
            className={styles.item}
          >
            <figure className={`card-surface ${styles.card}`}>
              <span className={styles.mark} aria-hidden="true">
                &ldquo;
              </span>
              <div className={styles.photo}>{item.photo}</div>
              <blockquote>{item.quote}</blockquote>
              <figcaption>{item.author}</figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
