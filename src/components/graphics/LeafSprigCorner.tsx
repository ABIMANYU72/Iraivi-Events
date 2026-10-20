import styles from "./LeafSprigCorner.module.css";

type Corner = "top-left" | "top-right" | "bottom-left" | "bottom-right";

type LeafSprigCornerProps = {
  corner?: Corner;
  /** Width in pixels (default 120) */
  size?: number;
  className?: string;
};

/** [x, y, rotation, scale] for each leaf along the stem. */
const LEAVES: Array<[number, number, number, number]> = [
  [22, 20, 40, 1],
  [34, 38, 100, 0.9],
  [50, 46, 20, 1],
  [62, 62, 80, 0.85],
  [80, 68, 10, 0.95],
  [92, 84, 70, 0.75],
];

/**
 * A curving stem with leaves, for the corner of a card or section. It is drawn for the top-left
 * and mirrored for the other corners. Leaves use the zone's secondary colour (teal in Zone 3),
 * the stem the accent colour (rose gold in Zone 3).
 */
export function LeafSprigCorner({
  corner = "top-left",
  size = 120,
  className,
}: LeafSprigCornerProps) {
  return (
    <svg
      className={`${styles.sprig} ${className ?? ""}`}
      data-corner={corner}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M4 4C30 12 52 34 66 58s26 38 50 54"
        className={styles.stem}
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {LEAVES.map(([x, y, rotation, scale], i) => (
        <path
          key={i}
          d="M0 0C6-9 18-9 24 0 18 9 6 9 0 0Z"
          className={styles.leaf}
          transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale})`}
        />
      ))}
      <circle cx="116" cy="112" r="3" className={styles.bud} />
    </svg>
  );
}
