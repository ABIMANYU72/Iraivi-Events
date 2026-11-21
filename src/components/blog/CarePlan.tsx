"use client";

import { useState } from "react";
import styles from "./CarePlan.module.css";

type CarePlanProps = { title: string; items: string[]; intro: string; note: string };

/** The Care Plan box: a tickable checklist for the family. Ticks are not saved. */
export function CarePlan({ title, items, intro, note }: CarePlanProps) {
  const [done, setDone] = useState<Set<number>>(new Set());
  const toggle = (index: number) =>
    setDone((previous) => {
      const next = new Set(previous);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  return (
    <section className={styles.box} aria-labelledby="care-plan-title" data-section="care-plan">
      <p className={styles.kicker}>Care Plan</p>
      <h2 id="care-plan-title" className={styles.title}>
        {title}
      </h2>
      <p className={styles.intro}>{intro.replace(/^##.*\n/, "").trim()}</p>
      <p className={styles.progress} aria-live="polite">
        {done.size} of {items.length} done
      </p>
      <ul className={styles.list}>
        {items.map((item, index) => (
          <li key={item}>
            <label className={styles.row}>
              <input
                type="checkbox"
                checked={done.has(index)}
                onChange={() => toggle(index)}
                className={styles.input}
              />
              <span className={styles.tick} aria-hidden="true" />
              <span className={styles.text}>{item}</span>
            </label>
          </li>
        ))}
      </ul>
      {note ? <p className={styles.note}>{note.replace(/\*\*/g, "")}</p> : null}
    </section>
  );
}
