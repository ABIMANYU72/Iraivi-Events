import type { ReactNode } from "react";
import { Heading } from "@/components/ui/Heading";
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
  section?: string;
  /** Names the list for assistive technology (the cards have no visible heading of their own) */
  label: string;
  cards: QuickCard[];
};

/**
 * The detail cards of the Contact page, a stack in the right-hand column: a round gold-ringed icon
 * and the heading, hint and value of each. Call and WhatsApp are the most prominent (larger, with
 * their buttons) and, below 1024px, sit side by side as two tiles. The zone's frame (arched icon
 * badges in Zones 2 and 3) comes from the `data-frame` of the page layout around it.
 */
export function ContactQuick({ section, label, cards }: ContactQuickProps) {
  if (cards.length === 0) return null;
  return (
    <div className={styles.stack} data-section={section}>
      <ul className={styles.row} aria-label={label} data-count={cards.length}>
        {cards.map((card, index) => (
          <li
            key={card.id}
            className={styles.card}
            data-emphasis={card.emphasis ? "true" : "false"}
            data-card={card.id}
            style={{ "--i": index } as React.CSSProperties}
          >
            <span className={styles.icon}>{card.icon}</span>
            <div className={styles.text}>
              <Heading level={3} size={3}>
                {card.label}
              </Heading>
              {card.hint ? <p className={styles.hint}>{card.hint}</p> : null}
              <div className={styles.body}>{card.content}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
