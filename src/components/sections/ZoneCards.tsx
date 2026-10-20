import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { Section, type SectionVariant } from "@/components/ui/Section";
import { SectionHeader } from "./SectionHeader";
import styles from "./ZoneCards.module.css";

export type ZoneCardData = {
  title: string;
  tag?: string;
  text: string;
  buttonLabel: string;
  href: string;
  /** Optional bullet list (used on the Services page) */
  list?: string[];
  /** Optional one-line "Best for" note under the list */
  bestFor?: string;
};

type ZoneCardsProps = {
  id: string;
  heading: string;
  subheading?: string;
  cards: ZoneCardData[];
  variant?: SectionVariant;
  /** Semantic level of the heading; the Services page passes 1 */
  headingLevel?: 1 | 2;
};

export function ZoneCards({
  id,
  heading,
  subheading,
  cards,
  variant = "sandal",
  headingLevel = 2,
}: ZoneCardsProps) {
  if (cards.length === 0) return null;
  return (
    <Section variant={variant} labelledBy={id}>
      <SectionHeader id={id} heading={heading} subheading={subheading} level={headingLevel} />
      <ul className={styles.grid}>
        {cards.map((card) => (
          <li key={card.href} className={`card-surface ${styles.card}`}>
            {card.tag ? <p className={styles.tag}>{card.tag}</p> : null}
            <Heading level={headingLevel === 1 ? 2 : 3}>{card.title}</Heading>
            <p>{card.text}</p>
            {card.list && card.list.length > 0 ? (
              <ul className={styles.list}>
                {card.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
            {card.bestFor ? <p className={styles.bestFor}>{card.bestFor}</p> : null}
            <div className={styles.action}>
              <Button href={card.href} variant="primary">
                {card.buttonLabel}
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
