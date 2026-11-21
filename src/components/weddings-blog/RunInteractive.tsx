"use client";

import { RotateCcw } from "lucide-react";
import { useState } from "react";
import { backwardsTimes, formatClock, parseTime } from "./muhurthamTime";
import styles from "./RunSheet.module.css";

const DEFAULT_TIME = "07:30";
const DEFAULT_MINUTES = 7 * 60 + 30;

/** Type the priest-confirmed muhurtham time; the clock runs in reverse from it. */
export function BackwardsClock() {
  const [value, setValue] = useState(DEFAULT_TIME);
  const parsed = parseTime(value);
  const steps = backwardsTimes(parsed ?? DEFAULT_MINUTES);

  return (
    <div className={styles.back} data-section="z3.post.backwards">
      <div className={styles.backInput}>
        <label>
          Your muhurtham time
          <input
            type="time"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            aria-describedby="muhurtham-help"
          />
        </label>
        <button type="button" onClick={() => setValue(DEFAULT_TIME)}>
          <RotateCcw aria-hidden="true" size={16} /> Reset to 7:30 AM
        </button>
        <p id="muhurtham-help" aria-live="polite">
          {parsed === null
            ? "Enter a valid time to recalculate."
            : "Times below are calculated from this."}
        </p>
      </div>
      <ol className={styles.backList}>
        {steps.map((step) => (
          <li key={step.label} data-fixed={step.fixed ? "true" : undefined}>
            <span className={styles.backTime}>{formatClock(step.at)}</span>
            <span className={styles.backBody}>
              <strong>{step.label}</strong>
              <span>{step.detail}</span>
            </span>
            <span className={styles.backGap}>
              {step.minutes === 0 ? "Fixed" : `−${step.minutes} min`}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
