"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import styles from "./AlbumSubnav.module.css";

export type SubnavItem = { id: string; label: string };

type AlbumSubnavProps = {
  label: string;
  items: SubnavItem[];
  /** Section ID from docs/Content.md, for example "z2.gallery.album-nav" */
  section: string;
};

type Underline = { left: number; width: number };

/**
 * A sticky mini navigation with an anchor per kind of media on the album page. A gold underline
 * slides to the part of the page in view.
 */
export function AlbumSubnav({ label, items, section }: AlbumSubnavProps) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const [underline, setUnderline] = useState<Underline | null>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const targets = items
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => Boolean(node));
    if (targets.length < 2) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        const first = visible.sort(
          (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
        )[0];
        if (first) setActive(first.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px" },
    );
    targets.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [items]);

  useLayoutEffect(() => {
    const link = listRef.current?.querySelector<HTMLElement>(`[data-target="${active}"]`);
    if (link) setUnderline({ left: link.offsetLeft, width: link.offsetWidth });
  }, [active]);

  return (
    <nav aria-label={label} className={styles.nav} data-section={section}>
      <ul ref={listRef} className={styles.list}>
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              data-target={item.id}
              className={styles.link}
              aria-current={item.id === active ? "location" : undefined}
              onClick={() => setActive(item.id)}
            >
              {item.label}
            </a>
          </li>
        ))}
        {underline ? (
          <li
            aria-hidden="true"
            className={styles.underline}
            style={{ transform: `translateX(${underline.left}px)`, width: underline.width }}
          />
        ) : null}
      </ul>
    </nav>
  );
}
