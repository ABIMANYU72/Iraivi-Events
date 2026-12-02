import { Stagger } from "@/components/motion/Stagger";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import styles from "./PromiseCards.module.css";

type PromiseCardsProps = {
  section: string;
  id: string;
  heading: string;
  items: Array<{ title: string; text: string }>;
};

/** The four promises as cards. */
export function PromiseCards({ section, id, heading, items }: PromiseCardsProps) {
  return (
    <Section variant="sandal" labelledBy={id} dataSection={section}>
      <SectionHeader id={id} heading={heading} />
      <Stagger as="ul" itemAs="li" step={110} className={styles.grid} itemClassName={styles.cell}>
        {items.map((item) => (
          <div key={item.title} className={`card-surface ${styles.card}`}>
            <Heading level={3} size={3}>
              {item.title}
            </Heading>
            <p>{item.text}</p>
          </div>
        ))}
      </Stagger>
    </Section>
  );
}
