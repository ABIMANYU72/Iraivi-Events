"use client";

import { useId, useState } from "react";
import styles from "./MenuPost.module.css";

type Tier = {
  guests: string;
  label: string;
  intro: string;
  items: Array<{ k: string; v: string }>;
};

/** A value of "?" means a figure only the caterer can supply; it is shown plainly, never guessed. */
function Value({ value }: { value: string }) {
  if (value === "?") return <span className={styles.chip}>Tested figure to be added</span>;
  return <>{value}</>;
}

/** Tabs for 300, 500 and 1,000 guests: staff, serving style and kitchen needs for each. */
export function GuestTabs({ tiers }: { tiers: Tier[] }) {
  const [active, setActive] = useState(0);
  const base = useId();
  const tier = tiers[active] ?? tiers[0];
  if (!tier) return null;

  return (
    <div className={styles.tabs} data-section="z3.post.tabs">
      <div role="tablist" aria-label="Guest count" className={styles.tabList}>
        {tiers.map((item, index) => (
          <button
            key={item.guests}
            type="button"
            role="tab"
            id={`${base}-tab-${index}`}
            aria-selected={active === index}
            aria-controls={`${base}-panel`}
            tabIndex={active === index ? 0 : -1}
            className={styles.tab}
            onClick={() => setActive(index)}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") setActive((active + 1) % tiers.length);
              if (event.key === "ArrowLeft") setActive((active - 1 + tiers.length) % tiers.length);
            }}
          >
            <strong>{item.guests}</strong>
            <span>guests</span>
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id={`${base}-panel`}
        aria-labelledby={`${base}-tab-${active}`}
        className={styles.panel}
      >
        <p className={styles.panelLabel}>{tier.label}</p>
        <dl className={styles.facts}>
          {tier.items.map((item) => (
            <div key={item.k}>
              <dt>{item.k}</dt>
              <dd>
                <Value value={item.v} />
              </dd>
            </div>
          ))}
        </dl>
        <p className={styles.panelNote}>{tier.intro}</p>
      </div>
    </div>
  );
}

/** Number of batches = diners divided by seats per batch, rounded up. */
export function BatchCalc() {
  const [guests, setGuests] = useState(500);
  const [seats, setSeats] = useState(100);
  const valid = guests > 0 && seats > 0;
  const batches = valid ? Math.ceil(guests / seats) : 0;

  return (
    <div className={styles.calc} data-section="z3.post.batchcalc">
      <p className={styles.calcFormula}>
        Number of batches = Total expected diners ÷ Dining seats per batch
      </p>
      <div className={styles.calcRow}>
        <label>
          Expected diners
          <input
            type="number"
            min={1}
            inputMode="numeric"
            value={guests || ""}
            onChange={(event) => setGuests(Number(event.target.value))}
          />
        </label>
        <label>
          Seats per batch
          <input
            type="number"
            min={1}
            inputMode="numeric"
            value={seats || ""}
            onChange={(event) => setSeats(Number(event.target.value))}
          />
        </label>
        <p className={styles.calcResult} aria-live="polite">
          <strong>{valid ? batches : "–"}</strong>
          <span>serving batches</span>
        </p>
      </div>
    </div>
  );
}

/** Caterer questions with tick boxes and a running count. */
export function Checklist({ items }: { items: string[] }) {
  const [done, setDone] = useState<boolean[]>(() => items.map(() => false));
  const count = done.filter(Boolean).length;

  return (
    <div className={styles.check} data-section="z3.post.checklist">
      <ul>
        {items.map((item, index) => (
          <li key={item}>
            <label>
              <input
                type="checkbox"
                checked={done[index] ?? false}
                onChange={() =>
                  setDone((current) => current.map((old, i) => (i === index ? !old : old)))
                }
              />
              <span>{item}</span>
            </label>
          </li>
        ))}
      </ul>
      <p className={styles.checkCount} aria-live="polite">
        {count} of {items.length} asked
        <span className={styles.bar} aria-hidden="true">
          <span style={{ width: `${(count / items.length) * 100}%` }} />
        </span>
      </p>
    </div>
  );
}
