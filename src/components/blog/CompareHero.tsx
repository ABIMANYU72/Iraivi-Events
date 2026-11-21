import Link from "next/link";
import { GopuramSkyline } from "@/components/graphics/GopuramSkyline";
import { MarigoldPetals } from "@/components/graphics/MarigoldPetals";
import { AgeFinder } from "./AgeFinder";
import styles from "./CompareHero.module.css";

export type CompareCard = {
  age: string;
  name: string;
  line: string;
  href: string;
  tone: "maroon" | "gold" | "green";
};

type CompareHeroProps = {
  title: string;
  lead?: string;
  backHref: string;
  backLabel: string;
  meta: string;
  dateTime: string;
  dateLabel: string;
  cards: CompareCard[];
};

/** Header for the comparison post: the title, three big colour cards, and the age finder. */
export function CompareHero({
  title,
  lead,
  backHref,
  backLabel,
  meta,
  dateTime,
  dateLabel,
  cards,
}: CompareHeroProps) {
  return (
    <section className={styles.hero} aria-labelledby="post-title">
      <MarigoldPetals />
      <div className={styles.inner}>
        <Link href={backHref} className={styles.back}>
          <span className={styles.arrow} aria-hidden="true">
            ←
          </span>
          {backLabel}
        </Link>
        <h1 id="post-title" className={styles.title}>
          {title}
        </h1>
        {lead ? <p className={styles.lead}>{lead}</p> : null}
        <p className={styles.meta}>
          {meta}
          <span aria-hidden="true"> · </span>
          <time dateTime={dateTime}>{dateLabel}</time>
        </p>
        <ul className={styles.cards}>
          {cards.map((card) => (
            <li key={card.age}>
              <Link href={card.href} className={styles.card} data-tone={card.tone}>
                <span className={styles.age}>{card.age}</span>
                <span className={styles.name}>{card.name}</span>
                <span className={styles.line}>{card.line}</span>
                <span className={styles.more}>Read the guide →</span>
              </Link>
            </li>
          ))}
        </ul>
        <AgeFinder />
      </div>
      <div className={styles.skyline} aria-hidden="true">
        <GopuramSkyline layer={2} />
      </div>
    </section>
  );
}
