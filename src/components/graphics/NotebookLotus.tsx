import styles from "./graphics.module.css";

type NotebookLotusProps = { className?: string };

/** A small notebook with a lotus on its cover, for the blog page. Flat shapes in token colours. */
export function NotebookLotus({ className }: NotebookLotusProps) {
  return (
    <svg className={className} viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <g className={styles.surface} fill="currentColor">
        <rect x="46" y="30" width="116" height="150" rx="8" transform="rotate(4 104 105)" />
      </g>
      <g className={styles.primary} fill="currentColor">
        <rect x="38" y="24" width="116" height="150" rx="8" />
      </g>
      <rect
        x="38"
        y="24"
        width="14"
        height="150"
        rx="4"
        className={styles.primaryDark}
        fill="currentColor"
      />
      <g className={styles.accent} fill="currentColor">
        {[44, 66, 88, 110, 132, 154].map((y) => (
          <circle key={y} cx="45" cy={y} r="3.4" />
        ))}
      </g>
      <g
        className={styles.accent}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="translate(70 62)"
      >
        <path d="M30 4c8 8 8 24 0 32-8-8-8-24 0-32Z" />
        <path d="M30 36c-3-10-11-15-20-15 0 10 8 17 20 15Z" />
        <path d="M30 36c3-10 11-15 20-15 0 10-8 17-20 15Z" />
        <path d="M6 44c8 6 16 8 24 8s16-2 24-8" />
      </g>
      <g
        className={styles.accent}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.7"
      >
        <path d="M78 130h48M78 142h36" />
      </g>
      {/* A pencil leaning on the notebook */}
      <g transform="rotate(32 150 120)">
        <rect
          x="142"
          y="60"
          width="12"
          height="82"
          rx="2"
          className={styles.accent}
          fill="currentColor"
        />
        <path d="M142 142h12l-6 14Z" className={styles.accentText} fill="currentColor" />
      </g>
    </svg>
  );
}
