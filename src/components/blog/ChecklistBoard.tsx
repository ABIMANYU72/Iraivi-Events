"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import styles from "./ChecklistBoard.module.css";

export type ChecklistGroup = {
  title: string;
  time: string;
  items: string[];
  note?: string;
  link?: { label: string; href: string };
};

type ChecklistBoardProps = {
  groups: ChecklistGroup[];
  pdf: { href: string; label: string };
  /** Storage key, so ticks survive a refresh in this browser only */
  storageKey: string;
};

const TONES = ["maroon", "gold", "green"] as const;

/** Time-grouped tick boxes with a progress bar and a link to the printable PDF. */
export function ChecklistBoard({ groups, pdf, storageKey }: ChecklistBoardProps) {
  const total = useMemo(() => groups.reduce((sum, group) => sum + group.items.length, 0), [groups]);
  const [done, setDone] = useState<Set<string>>(new Set());

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      // Loaded after mount on purpose, so the server and first client render match.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved) setDone(new Set(JSON.parse(saved) as string[]));
    } catch {
      // storage blocked: ticks just stay on this page view
    }
  }, [storageKey]);

  const update = (next: Set<string>) => {
    setDone(next);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify([...next]));
    } catch {
      // ignore
    }
  };
  const toggle = (id: string) => {
    const next = new Set(done);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    update(next);
  };
  const percent = total === 0 ? 0 : Math.round((done.size / total) * 100);

  return (
    <div className={styles.board} data-section="checklist-board">
      <div className={styles.toolbar}>
        <div className={styles.progressWrap}>
          <p className={styles.progressText} aria-live="polite">
            {done.size} of {total} done
          </p>
          <div
            className={styles.bar}
            role="progressbar"
            aria-label="Checklist progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
          >
            <span className={styles.fill} style={{ width: `${percent}%` }} />
          </div>
        </div>
        <div className={styles.buttons}>
          <a href={pdf.href} download className={styles.download}>
            <span aria-hidden="true">↓</span> {pdf.label}
          </a>
          <button
            type="button"
            className={styles.reset}
            onClick={() => update(new Set())}
            disabled={done.size === 0}
          >
            Clear ticks
          </button>
        </div>
      </div>

      <div className={styles.grid}>
        {groups.map((group, groupIndex) => {
          const tone = TONES[groupIndex % TONES.length];
          return (
            <section key={group.title} className={styles.group} data-tone={tone}>
              <header className={styles.header}>
                <span className={styles.number} aria-hidden="true">
                  {groupIndex + 1}
                </span>
                <h3 className={styles.groupTitle}>{group.title}</h3>
                <span className={styles.time}>{group.time}</span>
              </header>
              <ul className={styles.list}>
                {group.items.map((item, itemIndex) => {
                  const id = `${groupIndex}-${itemIndex}`;
                  return (
                    <li key={id}>
                      <label className={styles.row}>
                        <input
                          type="checkbox"
                          className={styles.input}
                          checked={done.has(id)}
                          onChange={() => toggle(id)}
                        />
                        <span className={styles.tick} aria-hidden="true" />
                        <span className={styles.text}>{item}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
              {group.note || group.link ? (
                <p className={styles.note}>
                  {group.note}
                  {group.link ? (
                    <>
                      {" "}
                      <Link href={group.link.href}>{group.link.label}</Link>
                    </>
                  ) : null}
                </p>
              ) : null}
            </section>
          );
        })}
      </div>
    </div>
  );
}
