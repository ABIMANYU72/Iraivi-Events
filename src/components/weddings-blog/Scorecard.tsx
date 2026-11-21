"use client";

import { useState } from "react";
import styles from "./ServicePost.module.css";

type ScorecardProps = {
  questions: Array<{ q: string; a: string }>;
  areas: string[];
};

/** The ten questions, then a 1 to 5 score per area that adds up to a total out of 50. */
export function Scorecard({ questions, areas }: ScorecardProps) {
  const [scores, setScores] = useState<number[]>(() => areas.map(() => 0));
  const total = scores.reduce((sum, value) => sum + value, 0);
  const max = areas.length * 5;

  return (
    <div className={styles.scoreWrap} data-section="z3.post.scorecard">
      <ol className={styles.questions}>
        {questions.map((item, index) => (
          <li key={item.q}>
            <span className={styles.qNo} aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <strong>{item.q}</strong>
              <p>{item.a}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className={styles.board}>
        <h3>Wedding planner evaluation scorecard</h3>
        <p>Give each planner a score from 1 to 5 for every area.</p>
        <ul>
          {areas.map((area, index) => (
            <li key={area}>
              <span id={`score-area-${index}`}>{area}</span>
              <div
                role="radiogroup"
                aria-labelledby={`score-area-${index}`}
                className={styles.dots}
              >
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    role="radio"
                    aria-checked={scores[index] === value}
                    aria-label={`${value} out of 5`}
                    onClick={() =>
                      setScores((current) => current.map((old, i) => (i === index ? value : old)))
                    }
                  >
                    {value}
                  </button>
                ))}
              </div>
            </li>
          ))}
        </ul>
        <p className={styles.total} aria-live="polite">
          Total <strong>{total}</strong> / {max}
          <button type="button" onClick={() => setScores(areas.map(() => 0))}>
            Reset
          </button>
        </p>
      </div>
    </div>
  );
}
