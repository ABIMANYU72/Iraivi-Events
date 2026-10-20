import styles from "./graphics.module.css";

type SceneMandapamProps = { className?: string };

const PILLARS = [128, 232, 368, 472];

/** Scallops along the lower edge of the canopy: n half circles of width w starting at x. */
function fringe(x: number, y: number, count: number, width: number): string {
  return `M${x} ${y}${`a${width / 2} ${width / 2} 0 0 0 ${width} 0`.repeat(count)}`;
}

/** A garland sagging between two pillars, with flowers along it. */
function Garland({ from, to }: { from: number; to: number }) {
  const mid = (from + to) / 2;
  const flowers = [0.2, 0.4, 0.6, 0.8].map((t) => {
    // Point on the quadratic curve from (from, 150) via (mid, 214) to (to, 150)
    const x = (1 - t) * (1 - t) * from + 2 * (1 - t) * t * mid + t * t * to;
    const y = (1 - t) * (1 - t) * 150 + 2 * (1 - t) * t * 214 + t * t * 150;
    return { x, y };
  });
  return (
    <g>
      <path
        d={`M${from} 150Q${mid} 214 ${to} 150`}
        className={styles.accent}
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      />
      {flowers.map((f) => (
        <circle
          key={f.x}
          cx={f.x}
          cy={f.y + 4}
          r="6"
          className={styles.primary}
          fill="currentColor"
        />
      ))}
    </g>
  );
}

/**
 * A decorated wedding mandapam: four pillars, a fringed canopy, hanging garlands, two lamps and
 * a pair of seats on a raised platform. Flat shapes in token colours.
 */
export function SceneMandapam({ className }: SceneMandapamProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 600 420"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
      focusable="false"
    >
      {/* Canopy */}
      <path d="M60 136L300 36l240 100Z" className={styles.primary} fill="currentColor" />
      <path
        d="M60 136L300 36l240 100"
        className={styles.accent}
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        d="M300 36v-14"
        className={styles.accent}
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="300" cy="18" r="6" className={styles.accent} fill="currentColor" />
      <path
        d={`${fringe(60, 136, 12, 40)}V120H60Z`}
        className={styles.accent}
        fill="currentColor"
      />
      <path
        d={fringe(60, 136, 12, 40)}
        className={styles.primaryDark}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />

      {/* Pillars */}
      {PILLARS.map((x) => (
        <g key={x}>
          <rect
            x={x - 10}
            y="136"
            width="20"
            height="236"
            className={styles.primaryDark}
            fill="currentColor"
          />
          <rect
            x={x - 14}
            y="136"
            width="28"
            height="10"
            className={styles.accent}
            fill="currentColor"
          />
          <rect
            x={x - 14}
            y="226"
            width="28"
            height="6"
            className={styles.accent}
            fill="currentColor"
          />
          <rect
            x={x - 14}
            y="316"
            width="28"
            height="6"
            className={styles.accent}
            fill="currentColor"
          />
          <rect
            x={x - 16}
            y="364"
            width="32"
            height="10"
            className={styles.accent}
            fill="currentColor"
          />
        </g>
      ))}
      <Garland from={128} to={232} />
      <Garland from={232} to={368} />
      <Garland from={368} to={472} />

      {/* Platform and seats */}
      <rect
        x="86"
        y="372"
        width="428"
        height="22"
        className={styles.primaryDark}
        fill="currentColor"
      />
      <rect x="70" y="394" width="460" height="14" className={styles.surface} fill="currentColor" />
      <g className={styles.accent} fill="currentColor">
        <rect x="262" y="318" width="32" height="54" rx="4" />
        <rect x="306" y="318" width="32" height="54" rx="4" />
      </g>
      <g className={styles.primary} fill="currentColor">
        <rect x="256" y="352" width="44" height="20" rx="3" />
        <rect x="300" y="352" width="44" height="20" rx="3" />
      </g>

      {/* Lamps either side of the seats */}
      {[190, 410].map((x) => (
        <g key={x}>
          <circle
            cx={x}
            cy="296"
            r="26"
            className={styles.accent}
            fill="currentColor"
            opacity="0.2"
          />
          <path
            d={`M${x} 372V312M${x - 14} 372H${x + 14}`}
            className={styles.accent}
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path d={`M${x - 14} 310c2 8 26 8 28 0Z`} className={styles.accent} fill="currentColor" />
          <path
            d={`M${x} 284c6 8 8 14 0 22-8-8-6-14 0-22Z`}
            className={styles.accentText}
            fill="currentColor"
          />
        </g>
      ))}

      {/* Floor decoration */}
      <g
        className={styles.accent}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        opacity="0.8"
      >
        <ellipse cx="300" cy="404" rx="70" ry="6" />
        <ellipse cx="300" cy="404" rx="40" ry="3.5" />
      </g>
    </svg>
  );
}
