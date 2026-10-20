import type { ReactNode } from "react";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import styles from "./ContactQuick.module.css";

export type QuickCard = {
  id: string;
  label: string;
  icon: ReactNode;
  content: ReactNode;
  /** One short line under the title */
  hint?: string;
  /** Call and WhatsApp are drawn larger */
  emphasis?: boolean;
};

type ContactQuickProps = {
  /** Section ID from docs/Content.md, for example "z1.contact.quick" */
  section: string;
  /** Names the list for assistive technology (the section has no visible heading of its own) */
  label: string;
  cards: QuickCard[];
};

/**
 * Five contact cards in a row (a scroll-snap strip on phones). Call and WhatsApp are larger. The
 * icon bounces once on hover and the Call card gives one soft pulse when it comes into view.
 */
export function ContactQuick({ section, label, cards }: ContactQuickProps) {
  if (cards.length === 0) return null;
  return (
    <Section variant="sandal" dataSection={section} className={styles.section}>
      <ul className={styles.row} aria-label={label} data-count={cards.length}>
        {cards.map((card) => (
          <li
            key={card.id}
            className={`card-surface ${styles.card}`}
            data-emphasis={card.emphasis ? "true" : "false"}
            data-card={card.id}
          >
            <span className={`card-icon ${styles.icon}`}>{card.icon}</span>
            <Heading level={2} size={3}>
              {card.label}
            </Heading>
            {card.hint ? <p className={styles.hint}>{card.hint}</p> : null}
            <div className={styles.body}>{card.content}</div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
