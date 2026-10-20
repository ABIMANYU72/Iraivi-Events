import { Stagger } from "@/components/motion/Stagger";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Heading } from "@/components/ui/Heading";
import { Section, type SectionVariant } from "@/components/ui/Section";
import styles from "./ValueCards.module.css";

type ValueCardsProps = {
  /** Section ID from docs/Content.md, for example "z1.about.values" */
  section: string;
  id: string;
  heading: string;
  items: Array<{ title: string; text: string }>;
  variant?: SectionVariant;
};

/**
 * Four tall cards in a row, each with a large outlined numeral. On screens with a mouse the
 * sentence stays folded away until the card is hovered or focused; everywhere else it is shown.
 */
export function ValueCards({ section, id, heading, items, variant = "sandal" }: ValueCardsProps) {
  if (items.length === 0) return null;
  return (
    <Section variant={variant} labelledBy={id} dataSection={section}>
      <SectionHeader id={id} heading={heading} />
      <Stagger as="ul" itemAs="li" step={110} className={styles.grid}>
        {items.map((item, index) => (
          <article key={item.title} className={`card-surface ${styles.card}`} tabIndex={0}>
            <span className={styles.numeral} aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <Heading level={3}>{item.title}</Heading>
            <div className={styles.more}>
              <p>{item.text}</p>
            </div>
          </article>
        ))}
      </Stagger>
    </Section>
  );
}
