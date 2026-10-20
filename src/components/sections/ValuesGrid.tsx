import { Heading } from "@/components/ui/Heading";
import { Section, type SectionVariant } from "@/components/ui/Section";
import { SectionHeader } from "./SectionHeader";
import styles from "./ValuesGrid.module.css";

export type ValueItem = { title: string; text: string; meta?: string };

type ValuesGridProps = {
  id: string;
  heading: string;
  items: ValueItem[];
  variant?: SectionVariant;
};

/** Titled cards in a grid. Also used for the team section. Hides when empty. */
export function ValuesGrid({ id, heading, items, variant = "sandal" }: ValuesGridProps) {
  if (items.length === 0) return null;
  return (
    <Section variant={variant} labelledBy={id}>
      <SectionHeader id={id} heading={heading} />
      <ul className={styles.grid}>
        {items.map((item) => (
          <li key={item.title} className={styles.item}>
            <Heading level={3}>{item.title}</Heading>
            {item.meta ? <p className={styles.meta}>{item.meta}</p> : null}
            <p>{item.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
