import type { ReactNode } from "react";
import styles from "./PillarGuideParts.module.css";

/** Wide tables scroll sideways on small screens instead of breaking the layout. */
function GuideTable({ children }: { children?: ReactNode }) {
  return (
    <div className={styles.tableWrap}>
      <table>{children}</table>
    </div>
  );
}

/** Quick-facts card: wraps a two-column table and gives it the card treatment. */
export function QuickFacts({ children }: { children?: ReactNode }) {
  return (
    <div className={styles.quickFacts} data-section="quick-facts">
      {children}
    </div>
  );
}

const DAY_ONE = [
  "Sankalpam",
  "Ganapathi Homam",
  "Navagraha Homam",
  "Mrityunjaya Homam",
  "Ayush Homam",
  "Other homams, as per package",
];

const DAY_TWO = [
  "Kalasa Pooja",
  "Kalasa Abhishekam",
  "New clothes",
  "Mangalya Dharanam",
  "Exchange of garlands",
  "Blessings from elders",
  "Veda Aseervachanam",
  "Avabrutha Snanam",
];

function TimelineColumn({ day, title, steps }: { day: string; title: string; steps: string[] }) {
  return (
    <div className={styles.timelineDay}>
      <p className={styles.timelineDayLabel}>{day}</p>
      <p className={styles.timelineDayTitle}>{title}</p>
      <ol className={styles.timelineSteps}>
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </div>
  );
}

/** The two-day ceremony as a timeline graphic. */
export function Timeline() {
  return (
    <figure className={styles.timeline} data-section="timeline">
      <div className={styles.timelineGrid}>
        <TimelineColumn day="Day 1" title="Preparatory poojas and homams" steps={DAY_ONE} />
        <TimelineColumn day="Day 2" title="Main ceremony and kalasa rituals" steps={DAY_TWO} />
      </div>
      <figcaption>Representative schedule. The order and homams depend on your package.</figcaption>
    </figure>
  );
}

/** Illustration: husband in dhoti and angavastram, wife in saree. */
export function DressCode() {
  return (
    <figure className={styles.dress} data-section="dress-code">
      <svg
        viewBox="0 0 360 300"
        role="img"
        aria-labelledby="dress-title"
        className={styles.dressSvg}
      >
        <title id="dress-title">
          A husband in a dhoti and angavastram beside his wife in a saree
        </title>
        <g>
          <circle cx="110" cy="62" r="24" className={styles.skin} />
          <path d="M88 56a22 22 0 0 1 44 0c-10-9-34-9-44 0z" className={styles.hair} />
          <rect x="82" y="88" width="56" height="86" rx="14" className={styles.skin} />
          <path d="M76 160h68l12 118h-36l-10-70-10 70H64z" className={styles.clothEdge} />
          <path d="M66 262h88" className={styles.strokeGold} strokeWidth="4" />
          <path d="M82 88h56l-4 18-48 40-10-6z" className={styles.maroon} />
          <path d="M82 88l22 66" className={styles.strokeGold} strokeWidth="4" />
        </g>
        <g>
          <circle cx="250" cy="62" r="23" className={styles.skin} />
          <path
            d="M226 58a24 24 0 0 1 48 0c0 14-6 26-6 26h-36s-6-12-6-26z"
            className={styles.hair}
          />
          <circle cx="250" cy="40" r="6" className={styles.goldLight} />
          <rect x="228" y="88" width="44" height="70" rx="12" className={styles.goldDeep} />
          <path d="M224 90h52l30 188H194z" className={styles.maroon} />
          <path d="M224 90l56 88-6 24-58-92z" className={styles.gold} />
          <path d="M196 262h108" className={styles.strokeLight} strokeWidth="6" />
          <path d="M200 274h100" className={styles.strokeGold} />
        </g>
      </svg>
      <figcaption>
        <strong>Husband:</strong> dhoti and angavastram. <strong>Wife:</strong> traditional saree.
      </figcaption>
    </figure>
  );
}

export const guideComponents = {
  table: GuideTable,
  QuickFacts,
  Timeline,
  DressCode,
};
