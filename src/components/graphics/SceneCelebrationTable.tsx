import styles from "./graphics.module.css";

type SceneCelebrationTableProps = { className?: string };

/** [x, y, radius, colour class] for the small dishes laid out on the leaf. */
const DISHES: Array<[number, number, number, string | undefined]> = [
  [186, 168, 20, styles.primary],
  [236, 150, 16, styles.accent],
  [286, 168, 20, styles.accentText],
  [338, 150, 16, styles.primaryDark],
  [390, 168, 20, styles.muted],
  [432, 154, 12, styles.accent],
];

/**
 * A banana-leaf meal seen from above, with a ring of rice, curries and sweets, a tumbler and
 * two lamps. Flat shapes in token colours.
 */
export function SceneCelebrationTable({ className }: SceneCelebrationTableProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 600 420"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      {/* Table */}
      <rect
        x="20"
        y="30"
        width="560"
        height="360"
        rx="28"
        className={styles.surface}
        fill="currentColor"
      />
      <rect
        x="20"
        y="30"
        width="560"
        height="360"
        rx="28"
        className={styles.accent}
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      />
      <rect
        x="38"
        y="48"
        width="524"
        height="324"
        rx="20"
        className={styles.accent}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.6"
      />

      {/* Banana leaf with a midrib */}
      <g transform="rotate(-4 300 210)">
        <path
          d="M60 210C110 120 240 96 340 100c110 4 170 40 200 110-30 70-90 106-200 110-100 4-230-20-280-110Z"
          className={styles.success}
          fill="currentColor"
        />
        <path
          d="M70 210H530"
          className={styles.background}
          stroke="currentColor"
          strokeWidth="2"
          opacity="0.5"
        />
        <path
          d="M120 170L170 210M200 150L240 210M290 142L320 210M380 144L400 210M460 160L470 210M120 250L170 210M200 270L240 210M290 278L320 210M380 276L400 210M460 260L470 210"
          className={styles.background}
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.28"
          fill="none"
        />

        {/* Rice and the dishes around it */}
        <circle cx="300" cy="236" r="46" className={styles.background} fill="currentColor" />
        <circle
          cx="300"
          cy="236"
          r="46"
          className={styles.border}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <g opacity="0.55" className={styles.border} fill="currentColor">
          <circle cx="284" cy="224" r="3" />
          <circle cx="306" cy="230" r="3" />
          <circle cx="322" cy="244" r="3" />
          <circle cx="292" cy="250" r="3" />
        </g>
        {DISHES.map(([x, y, radius, tone]) => (
          <circle key={x} cx={x} cy={y} r={radius} className={tone} fill="currentColor" />
        ))}
        {/* Papad and sweets along the bottom */}
        <circle
          cx="212"
          cy="280"
          r="22"
          className={styles.accent}
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        />
        <circle
          cx="388"
          cy="282"
          r="22"
          className={styles.accent}
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        />
        <circle cx="250" cy="300" r="12" className={styles.primary} fill="currentColor" />
        <circle cx="350" cy="300" r="12" className={styles.primaryDark} fill="currentColor" />
      </g>

      {/* Tumbler */}
      <circle cx="120" cy="326" r="20" className={styles.background} fill="currentColor" />
      <circle
        cx="120"
        cy="326"
        r="20"
        className={styles.accent}
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      />
      <circle
        cx="120"
        cy="326"
        r="12"
        className={styles.border}
        fill="currentColor"
        opacity="0.7"
      />

      {/* Lamps */}
      {[
        [84, 88],
        [516, 88],
      ].map(([x, y]) => (
        <g key={x}>
          <circle
            cx={x}
            cy={y}
            r="34"
            className={styles.accent}
            fill="currentColor"
            opacity="0.2"
          />
          <circle cx={x} cy={y} r="14" className={styles.primaryDark} fill="currentColor" />
          <circle cx={x} cy={y} r="6" className={styles.accent} fill="currentColor" />
        </g>
      ))}

      {/* Scattered petals */}
      <g className={styles.accent} fill="currentColor" opacity="0.85">
        {[
          [150, 60, 20],
          [440, 70, -25],
          [530, 300, 35],
          [70, 250, -15],
          [480, 346, 10],
        ].map(([x, y, r]) => (
          <ellipse
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            rx="4"
            ry="8"
            transform={`rotate(${r} ${x} ${y})`}
          />
        ))}
      </g>
    </svg>
  );
}
