"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import { cx } from "@/lib/utils";
import styles from "./Accordion.module.css";

export type AccordionItem = {
  id: string;
  title: ReactNode;
  content: ReactNode;
};

type AccordionProps = {
  items: AccordionItem[];
  /** Open the item whose id matches the URL hash, and keep in sync on hash change */
  syncWithHash?: boolean;
  headingLevel?: 2 | 3 | 4;
  className?: string;
};

export function Accordion({
  items,
  syncWithHash = false,
  headingLevel = 3,
  className,
}: AccordionProps) {
  const [openIds, setOpenIds] = useState<ReadonlySet<string>>(new Set());
  const baseId = useId();
  const Heading = `h${headingLevel}` as const;

  useEffect(() => {
    if (!syncWithHash) return;
    const openFromHash = () => {
      const hash = decodeURIComponent(window.location.hash.replace(/^#/, ""));
      if (hash && items.some((item) => item.id === hash)) {
        setOpenIds((prev) => new Set(prev).add(hash));
        requestAnimationFrame(() =>
          document.getElementById(hash)?.scrollIntoView?.({ block: "start" }),
        );
      }
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [items, syncWithHash]);

  function toggle(id: string) {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className={cx(styles.accordion, className)}>
      {items.map((item) => {
        const open = openIds.has(item.id);
        const buttonId = `${baseId}-${item.id}-button`;
        const panelId = `${baseId}-${item.id}-panel`;
        return (
          <div key={item.id} id={item.id} className={styles.item}>
            <Heading className={styles.heading}>
              <button
                type="button"
                id={buttonId}
                className={styles.trigger}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
              >
                <span>{item.title}</span>
                <span className={cx(styles.icon, open && styles.iconOpen)} aria-hidden="true" />
              </button>
            </Heading>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!open}
              className={styles.panel}
            >
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}
