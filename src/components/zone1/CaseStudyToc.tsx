"use client";

import { useEffect, useState } from "react";
import styles from "./CaseStudyToc.module.css";

type CaseStudyTocProps = {
  label: string;
  items: Array<{ id: string; label: string }>;
};

/** Sidebar list of the page's sections; the one currently in view is highlighted. */
export function CaseStudyToc({ label, items }: CaseStudyTocProps) {
  const [current, setCurrent] = useState(items[0]?.id ?? "");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => element !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        const first = visible.sort(
          (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
        )[0];
        if (first) setCurrent(first.target.id);
      },
      { rootMargin: "-20% 0px -60% 0px" },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label={label} className={styles.toc}>
      <ol className={styles.list}>
        {items.map((item, index) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={styles.link}
              aria-current={current === item.id ? "location" : undefined}
            >
              <span className={styles.number} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
