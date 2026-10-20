"use client";

import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import styles from "./GalleryTabs.module.css";

export type GalleryTab = { id: string; label: string; panel: ReactNode; intro?: string };

type GalleryTabsProps = {
  tabs: GalleryTab[];
  /** Tab opened on load (from ?service=...) */
  initialId: string;
  /** Query parameter kept in sync with the selected tab */
  queryParam?: string;
  /** Hash kept on the URL so a shared link scrolls to the gallery */
  hash?: string;
  /** Accessible name of the tab list */
  label: string;
  /** Keep the tab bar under the header while the pictures scroll past */
  sticky?: boolean;
};

/** WAI-ARIA tabs with automatic activation, arrow/Home/End keys and URL state. */
export function GalleryTabs({
  tabs,
  initialId,
  queryParam = "service",
  hash = "gallery",
  label,
  sticky = false,
}: GalleryTabsProps) {
  const uid = useId();
  const firstId = tabs[0]?.id ?? "";
  const [activeId, setActiveId] = useState(
    tabs.some((tab) => tab.id === initialId) ? initialId : firstId,
  );
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const listRef = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);
  // Panels only animate in after the visitor has switched tab, never on the first paint
  const [switched, setSwitched] = useState(false);

  // A gold pill slides under the selected tab
  useLayoutEffect(() => {
    const measure = () => {
      const tab = tabRefs.current[activeId];
      if (tab) setPill({ left: tab.offsetLeft, width: tab.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [activeId]);

  function select(id: string, focus: boolean) {
    setActiveId(id);
    setSwitched(true);
    if (focus) tabRefs.current[id]?.focus();
    const url = new URL(window.location.href);
    url.searchParams.set(queryParam, id);
    url.hash = hash;
    window.history.replaceState(null, "", url);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const index = tabs.findIndex((tab) => tab.id === activeId);
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tabs.length - 1;
    else return;
    event.preventDefault();
    const target = tabs[next];
    if (target) select(target.id, true);
  }

  return (
    <div>
      <div className={styles.bar} data-sticky={sticky}>
        <div
          ref={listRef}
          role="tablist"
          aria-label={label}
          className={styles.list}
          data-ready={pill ? "true" : "false"}
          onKeyDown={onKeyDown}
        >
          {pill ? (
            <span
              className={styles.pill}
              aria-hidden="true"
              style={{ transform: `translateX(${pill.left}px)`, width: pill.width }}
            />
          ) : null}
          {tabs.map((tab) => {
            const selected = tab.id === activeId;
            return (
              <button
                key={tab.id}
                ref={(node) => {
                  tabRefs.current[tab.id] = node;
                }}
                type="button"
                role="tab"
                id={`${uid}-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`${uid}-panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                className={styles.tab}
                onClick={() => select(tab.id, false)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
      {tabs.map((tab) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`${uid}-panel-${tab.id}`}
          aria-labelledby={`${uid}-tab-${tab.id}`}
          hidden={tab.id !== activeId}
          className={styles.panel}
          data-fresh={switched}
        >
          {tab.intro ? <p className={styles.intro}>{tab.intro}</p> : null}
          {tab.panel}
        </div>
      ))}
    </div>
  );
}
