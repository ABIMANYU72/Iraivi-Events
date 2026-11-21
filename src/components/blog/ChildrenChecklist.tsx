"use client";

import { useState } from "react";
import { contact, telHref, whatsappHref } from "@/config/contact";
import styles from "./ChildrenChecklist.module.css";

/** Highlighted checklist box. Ticks are for the reader's own use and are not saved. */
export function ChildrenChecklist({ title, items }: { title: string; items: string[] }) {
  const [done, setDone] = useState<Set<number>>(new Set());
  const toggle = (index: number) =>
    setDone((previous) => {
      const next = new Set(previous);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });

  return (
    <section className={styles.box} aria-labelledby="checklist-title" data-section="checklist">
      <p className={styles.kicker}>For the children</p>
      <h2 id="checklist-title" className={styles.title}>
        {title}
      </h2>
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
      <div className={styles.actions}>
        <a href={whatsappHref("Hello Iraivi Events, I am planning a Bheema Ratha Shanthi.")}>
          WhatsApp us
        </a>
        <a href={telHref}>Call {contact.phoneDisplay}</a>
      </div>
    </section>
  );
}
