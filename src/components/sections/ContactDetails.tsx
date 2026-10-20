import type { ReactNode } from "react";
import { Heading } from "@/components/ui/Heading";
import styles from "./ContactDetails.module.css";

export type ContactCard = {
  id: string;
  label: string;
  icon: ReactNode;
  content: ReactNode;
  /** One short line under the title */
  hint?: string;
};

/** Grid of small contact cards (call, WhatsApp, email, address, hours). */
export function ContactDetails({ cards }: { cards: ContactCard[] }) {
  if (cards.length === 0) return null;
  return (
    <ul className={styles.grid}>
      {cards.map((card) => (
        <li key={card.id} className={`card-surface ${styles.card}`}>
          <span className={`card-icon ${styles.icon}`}>{card.icon}</span>
          <Heading level={2} size={3}>
            {card.label}
          </Heading>
          {card.hint ? <p className={styles.hint}>{card.hint}</p> : null}
          <div className={styles.body}>{card.content}</div>
        </li>
      ))}
    </ul>
  );
}
