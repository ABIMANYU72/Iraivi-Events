"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import styles from "./ShowMoreList.module.css";

type ShowMoreListProps = {
  /** One list item per card; the first `initial` show, the rest sit behind "Show more" */
  children: ReactNode[];
  initial?: number;
  label: string;
  showMore: string;
  /** Ids of the cards, in order, so a #link to a hidden card can open the list */
  ids: string[];
};

/**
 * A list that shows its first cards and the rest after a button. The rest are in the page from the
 * start (hidden), so the button never changes the layout above it, and a link to a hidden card
 * (#id) opens the list and scrolls to it.
 */
export function ShowMoreList({ children, initial = 6, label, showMore, ids }: ShowMoreListProps) {
  const [expanded, setExpanded] = useState(false);
  const items = children as ReactNode[];
  const hiddenCount = Math.max(0, items.length - initial);

  useEffect(() => {
    if (expanded || hiddenCount === 0) return;
    const reveal = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const position = ids.indexOf(id);
      if (position >= initial) {
        setExpanded(true);
        // Scroll once the cards are no longer hidden
        requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
      }
    };
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, [expanded, hiddenCount, ids, initial]);

  return (
    <>
      <ul className={styles.list} aria-label={label}>
        {items.map((item, index) => (
          <li
            key={ids[index] ?? index}
            id={ids[index]}
            className={styles.item}
            hidden={!expanded && index >= initial}
          >
            {item}
          </li>
        ))}
      </ul>
      {hiddenCount > 0 && !expanded ? (
        <div className={styles.more}>
          <Button variant="secondary" onClick={() => setExpanded(true)}>
            {showMore}
          </Button>
        </div>
      ) : null}
    </>
  );
}
