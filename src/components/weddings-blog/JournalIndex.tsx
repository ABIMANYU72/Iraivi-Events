import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import styles from "./Journal.module.css";

export type JournalCard = {
  href: string;
  title: string;
  description: string;
  dateLabel: string;
  isoDate: string;
  readingLabel: string;
  category: string;
};

/** Published guides as one uniform list, in the order the posts are meant to be read. */
export function JournalIndex({ cards }: { cards: JournalCard[] }) {
  if (cards.length === 0) return null;
  return (
    <ul className={styles.rows} data-section="z3.blog.list">
      {cards.map((card) => (
        <li key={card.href} className={styles.row}>
          <div>
            <p className={styles.tag}>{card.category}</p>
            <h3>
              <Link href={card.href}>{card.title}</Link>
            </h3>
            <p>{card.description}</p>
          </div>
          <span className={styles.rowMeta}>
            <time dateTime={card.isoDate} className={styles.srOnly}>
              {card.dateLabel}
            </time>
            {card.readingLabel}
            <ArrowUpRight aria-hidden="true" size={22} />
          </span>
        </li>
      ))}
    </ul>
  );
}
