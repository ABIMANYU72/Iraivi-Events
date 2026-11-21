"use client";

import { useEffect, useState } from "react";
import styles from "./PostSidebarToc.module.css";

type PostSidebarTocProps = {
  /** Heading above the list, for example "In this article" */
  label: string;
  headings: Array<{ id: string; text: string }>;
};

/** The post's table of contents, sticky beside the article on wide screens. The heading being read is highlighted. */
export function PostSidebarToc({ label, headings }: PostSidebarTocProps) {
  const [current, setCurrent] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const elements = headings
      .map((heading) => document.getElementById(heading.id))
      .filter((element): element is HTMLElement => element !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        const first = visible.sort(
          (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
        )[0];
        if (first) setCurrent(first.target.id);
      },
      { rootMargin: "-15% 0px -70% 0px" },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;
  return (
    <nav className={styles.toc} aria-labelledby="post-toc-heading" data-section="post-toc">
      <h2 id="post-toc-heading" className={styles.title}>
        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="post-toc-list"
          onClick={() => setOpen((value) => !value)}
        >
          {label}
          <span className={styles.chevron} aria-hidden="true" />
        </button>
      </h2>
      <ol id="post-toc-list" className={styles.list} data-open={open}>
        {headings.map((heading) => (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              className={styles.link}
              onClick={() => setOpen(false)}
              aria-current={current === heading.id ? "location" : undefined}
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
