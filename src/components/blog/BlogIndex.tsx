"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { MotifIcon } from "./Motif";
import styles from "./BlogIndex.module.css";

export type IndexCard = {
  href: string;
  title: string;
  description: string;
  dateLabel: string;
  isoDate: string;
  readingLabel: string;
  category: string;
  layout: string;
  order: number;
};

/** Filter chips, a featured first guide, and a grid of designed cards. No photographs. */
export function BlogIndex({ cards }: { cards: IndexCard[] }) {
  const categories = ["All", ...Array.from(new Set(cards.map((card) => card.category)))];
  const [active, setActive] = useState("All");
  const [first, ...others] = cards;
  const visibleOthers = others.filter((card) => active === "All" || card.category === active);
  const showFeatured = first && (active === "All" || first.category === active);

  return (
    <div className={styles.wrap} data-section="blog-index">
      <div className={styles.filters} role="group" aria-label="Filter the guides">
        {categories.map((category) => {
          const count =
            category === "All"
              ? cards.length
              : cards.filter((card) => card.category === category).length;
          return (
            <button
              key={category}
              type="button"
              className={styles.chip}
              aria-pressed={active === category}
              onClick={() => setActive(category)}
            >
              {category}
              <span>{count}</span>
            </button>
          );
        })}
      </div>

      {showFeatured ? (
        <article className={styles.featured} data-tone="maroon">
          <div className={styles.featuredArt} aria-hidden="true">
            <span className={styles.ring} />
            <span className={`${styles.ring} ${styles.ringTwo}`} />
            <span className={styles.bigIcon}>
              <MotifIcon layout={first.layout} size={84} />
            </span>
          </div>
          <div className={styles.featuredBody}>
            <p className={styles.kicker}>Start here · {first.category}</p>
            <h2>
              <Link href={first.href}>{first.title}</Link>
            </h2>
            <p>{first.description}</p>
            <p className={styles.meta}>
              <time dateTime={first.isoDate}>{first.dateLabel}</time>
              <span aria-hidden="true"> · </span>
              {first.readingLabel}
            </p>
            <Link href={first.href} className={styles.cta}>
              Read the guide <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </div>
        </article>
      ) : null}

      <ul className={styles.grid}>
        {visibleOthers.map((card, index) => (
          <li key={card.href} style={{ animationDelay: `${index * 70}ms` }}>
            <article
              className={styles.card}
              data-tone={card.category === "Planning" ? "green" : "gold"}
            >
              <div className={styles.art} aria-hidden="true">
                <span className={styles.ring} />
                <span className={styles.iconBadge}>
                  <MotifIcon layout={card.layout} size={44} />
                </span>
              </div>
              <div className={styles.body}>
                <p className={styles.kicker}>{card.category}</p>
                <h3>
                  <Link href={card.href} className={styles.link}>
                    {card.title}
                  </Link>
                </h3>
                <p className={styles.desc}>{card.description}</p>
                <p className={styles.meta}>
                  <span>{card.readingLabel}</span>
                  <ArrowRight aria-hidden="true" size={20} className={styles.arrow} />
                </p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
