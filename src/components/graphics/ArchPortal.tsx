import type { ReactNode } from "react";
import styles from "./ArchPortal.module.css";

type ArchPortalProps = {
  children?: ReactNode;
  /** Width / height of the portal, for example "3 / 4" */
  aspectRatio?: string;
  className?: string;
};

/**
 * A temple-doorway frame for photos: a round-topped arch with a double gold border and a small
 * keystone diamond at the top. Put an image inside; it is cropped to the arch.
 */
export function ArchPortal({ children, aspectRatio = "3 / 4", className }: ArchPortalProps) {
  return (
    <div className={`${styles.portal} ${className ?? ""}`}>
      <svg className={styles.keystone} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M12 1l8 11-8 11L4 12 12 1Z" fill="currentColor" />
        <path d="M12 7l3.5 5L12 17l-3.5-5L12 7Z" fill="var(--color-background)" />
      </svg>
      <div className={styles.arch} style={{ aspectRatio }}>
        {children}
      </div>
    </div>
  );
}
