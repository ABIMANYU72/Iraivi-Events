"use client";

import { useId, useState, type ReactNode } from "react";
import styles from "./HomamGlossary.module.css";

export type HomamCard = {
  id: string;
  name: string;
  tamil: string;
  symbol: string;
  meaning: string;
  tag: string;
  /** True when the homam is tied to one ceremony; false when the priest decides */
  fixed: boolean;
  /** Plain text used only for searching */
  searchText: string;
  /** The longer explanation, rendered on the server */
  body: ReactNode;
};

/** Glossary grid: a search box and one card per homam that opens to a longer explanation. */
export function HomamGlossary({ cards }: { cards: HomamCard[] }) {
  const inputId = useId();
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const visible = cards.filter((card) => !needle || card.searchText.includes(needle));

  return (
    <div className={styles.wrap} data-section="homam-glossary">
      <div className={styles.search}>
        <label htmlFor={inputId}>Search the homams</label>
        <input
          id={inputId}
          type="search"
          placeholder="Try “Ayush”, “Shiva” or “health”"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <p aria-live="polite">
          {visible.length === cards.length
            ? `${cards.length} homams. Tap a card to read more.`
            : `${visible.length} of ${cards.length} homams match.`}
        </p>
      </div>
      <div className={styles.grid}>
        {cards.map((card) => (
          <details key={card.id} className={styles.card} hidden={!visible.includes(card)}>
            <summary className={styles.summary}>
              <span className={styles.symbol} aria-hidden="true">
                {card.symbol}
              </span>
              <span className={styles.titles}>
                <strong>{card.name}</strong>
                <span lang="ta">{card.tamil}</span>
              </span>
              <span className={styles.chevron} aria-hidden="true" />
              <span className={styles.meaning}>{card.meaning}</span>
              <span className={styles.tag} data-fixed={card.fixed}>
                Done in: {card.tag}
              </span>
            </summary>
            <div className={styles.more}>{card.body}</div>
          </details>
        ))}
      </div>
      {visible.length === 0 ? (
        <p className={styles.empty}>No homam matches that search. Try another word.</p>
      ) : null}
    </div>
  );
}
