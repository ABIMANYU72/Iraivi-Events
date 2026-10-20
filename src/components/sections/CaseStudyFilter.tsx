"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import styles from "./CaseStudyFilter.module.css";

export type FilterOption = { value: string; label: string; href: string };

type CaseStudyFilterProps = {
  label: string;
  options: FilterOption[];
  active: string;
  /** Left-align the pills (the Our Works hero) instead of centring them */
  align?: "start" | "center";
  /** Section ID from docs/Content.md, for example "z1.works.filter" */
  section?: string;
};

type Highlight = { left: number; top: number; width: number };

/**
 * Link-based filter, so it works without JavaScript and each state has a URL. Once the page has
 * loaded, a gold pill slides under the active option. Before that (and with no JavaScript) the
 * active link carries the same fill itself, so nothing jumps.
 */
export function CaseStudyFilter({
  label,
  options,
  active,
  align = "center",
  section,
}: CaseStudyFilterProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const [highlight, setHighlight] = useState<Highlight | null>(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const current = list.querySelector<HTMLElement>('[aria-current="page"]');
      const item = current?.parentElement;
      if (!current || !item) return;
      // The link fills its list item, so the item's offsets (relative to the list) place the pill
      setHighlight({ left: item.offsetLeft, top: item.offsetTop, width: current.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  return (
    <nav aria-label={label} className={styles.nav} data-align={align} data-section={section}>
      <ul ref={listRef} className={styles.list} data-ready={highlight ? "true" : "false"}>
        {highlight ? (
          <li
            className={styles.pill}
            aria-hidden="true"
            style={{
              transform: `translate(${highlight.left}px, ${highlight.top}px)`,
              width: highlight.width,
            }}
          />
        ) : null}
        {options.map((option) => (
          <li key={option.value}>
            <Link
              href={option.href}
              className={styles.link}
              aria-current={option.value === active ? "page" : undefined}
              scroll={false}
            >
              {option.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
