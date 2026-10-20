import { SprigMark } from "./SprigMark";
import styles from "./ornaments.module.css";

/** Thin line with a small leaf-sprig motif in the middle. Decorative only. */
export function SprigDivider({ className }: { className?: string }) {
  return (
    <div className={`${styles.divider} ${className ?? ""}`} aria-hidden="true">
      <span className={styles.line} />
      <SprigMark size={24} />
      <span className={styles.line} />
    </div>
  );
}
