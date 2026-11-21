"use client";

import { Copy, RotateCcw } from "lucide-react";
import { useState } from "react";
import { VENUE_CRITERIA, weightedPoints } from "./venueScoring";
import styles from "./VenuePost.module.css";

/** Weighted scoring sheet: tap a score from 1 to 5 and the points and the total out of 100 are worked out. */
export function VenueScorer() {
  const [scores, setScores] = useState<number[]>(() => VENUE_CRITERIA.map(() => 0));
  const [copied, setCopied] = useState(false);
  const total = scores.reduce(
    (sum, score, i) => sum + weightedPoints(score, VENUE_CRITERIA[i]!.weight),
    0,
  );
  const scored = scores.filter(Boolean).length;

  async function copy() {
    const lines = [
      "Venue selection criteria\tWeight\tScore / 5\tWeighted points",
      ...VENUE_CRITERIA.map(
        (c, i) =>
          `${c.name}\t${c.weight}\t${scores[i] || "___"}\t${scores[i] ? weightedPoints(scores[i]!, c.weight).toFixed(1) : ""}`,
      ),
      `Total\t100\t\t${total.toFixed(1)} / 100`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className={styles.scorer} data-section="z3.post.venuescorer">
      <div className={styles.scorerTable} role="table" aria-label="Venue scoring sheet">
        <div className={styles.scorerHead} role="row">
          <span role="columnheader">Venue selection criteria</span>
          <span role="columnheader">Weight</span>
          <span role="columnheader">Score / 5</span>
          <span role="columnheader">Points</span>
        </div>
        {VENUE_CRITERIA.map((criterion, index) => {
          const score = scores[index] ?? 0;
          return (
            <div className={styles.scorerRow} role="row" key={criterion.name}>
              <span role="cell" id={`venue-crit-${index}`}>
                {criterion.name}
              </span>
              <span role="cell" className={styles.weight}>
                {criterion.weight}
              </span>
              <div
                role="radiogroup"
                aria-labelledby={`venue-crit-${index}`}
                className={styles.dots}
              >
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    role="radio"
                    aria-checked={score === value}
                    aria-label={`${value} out of 5`}
                    onClick={() =>
                      setScores((current) =>
                        current.map((old, i) => (i === index ? (old === value ? 0 : value) : old)),
                      )
                    }
                  >
                    {value}
                  </button>
                ))}
              </div>
              <span role="cell" className={styles.points}>
                {score ? weightedPoints(score, criterion.weight).toFixed(1) : "–"}
              </span>
            </div>
          );
        })}
        <div className={styles.scorerTotal} role="row" aria-live="polite">
          <span role="cell">
            Total ({scored} of {VENUE_CRITERIA.length} scored)
          </span>
          <span role="cell" className={styles.weight}>
            100
          </span>
          <span role="cell" />
          <span role="cell" className={styles.totalPoints}>
            {total.toFixed(1)}
            <small> / 100</small>
          </span>
        </div>
      </div>
      <div className={styles.scorerActions}>
        <button type="button" onClick={copy}>
          <Copy aria-hidden="true" size={16} /> {copied ? "Copied" : "Copy as a table"}
        </button>
        <button type="button" onClick={() => setScores(VENUE_CRITERIA.map(() => 0))}>
          <RotateCcw aria-hidden="true" size={16} /> Reset
        </button>
      </div>
    </div>
  );
}
