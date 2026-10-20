"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import styles from "./AboutTabs.module.css";

type AboutTabsProps = {
  /** Accessible name of the tab list, usually the section heading */
  label: string;
  tabs: Array<{ id: string; title: string; text: string }>;
};

/**
 * The three "About us" points as a set of tabs (Approach, Commitment, Experience). The words
 * cross-fade when you switch. Arrow keys, Home and End move between tabs.
 */
export function AboutTabs({ label, tabs }: AboutTabsProps) {
  const uid = useId();
  const [activeId, setActiveId] = useState(tabs[0]?.id ?? "");
  const [switched, setSwitched] = useState(false);
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  function select(id: string, focus: boolean) {
    setActiveId(id);
    setSwitched(true);
    if (focus) refs.current[id]?.focus();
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

  if (tabs.length === 0) return null;
  return (
    <div className={styles.tabs}>
      <div role="tablist" aria-label={label} className={styles.list} onKeyDown={onKeyDown}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            ref={(node) => {
              refs.current[tab.id] = node;
            }}
            type="button"
            role="tab"
            id={`${uid}-tab-${tab.id}`}
            aria-selected={tab.id === activeId}
            aria-controls={`${uid}-panel-${tab.id}`}
            tabIndex={tab.id === activeId ? 0 : -1}
            className={styles.tab}
            onClick={() => select(tab.id, false)}
          >
            {tab.title}
          </button>
        ))}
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
          <p>{tab.text}</p>
        </div>
      ))}
    </div>
  );
}
