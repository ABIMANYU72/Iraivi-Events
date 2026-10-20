import styles from "./ornaments.module.css";

/** Thin gold line with a small central lotus/diamond motif. Decorative only. */
export function OrnamentDivider({ className }: { className?: string }) {
  return (
    <div className={`${styles.divider} ${className ?? ""}`} aria-hidden="true">
      <span className={styles.line} />
      <svg width="28" height="16" viewBox="0 0 28 16" fill="currentColor">
        <path d="M14 0l4 8-4 8-4-8 4-8Z" />
        <path d="M3 8l3-3 3 3-3 3-3-3Z" opacity="0.6" />
        <path d="M19 8l3-3 3 3-3 3-3-3Z" opacity="0.6" />
      </svg>
      <span className={styles.line} />
    </div>
  );
}
