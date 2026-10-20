import type { ReactNode } from "react";
import { SprigMark } from "./SprigMark";
import styles from "./ArchFrame.module.css";

type ArchFrameProps = {
  children?: ReactNode;
  /** Width / height of the frame, for example "3 / 4" */
  aspectRatio?: string;
  /** "window" adds rose-gold glazing bars, like an arched window */
  variant?: "arch" | "window";
  className?: string;
};

/**
 * Arch-shaped mask with a rose-gold border. Put an image inside, or use <ArchFallback /> when
 * there is no photo yet.
 */
export function ArchFrame({
  children,
  aspectRatio = "3 / 4",
  variant = "arch",
  className,
}: ArchFrameProps) {
  return (
    <div
      className={`${styles.arch} ${variant === "window" ? styles.window : ""} ${className ?? ""}`}
      style={{ aspectRatio }}
    >
      {children}
    </div>
  );
}

/** The image fallback: a sandal arch with a sprig motif. */
export function ArchFallback({ label, aspectRatio }: { label: string; aspectRatio?: string }) {
  return (
    <ArchFrame aspectRatio={aspectRatio}>
      <div className={styles.fallback} role="img" aria-label={label}>
        <SprigMark size={64} className={styles.sprig} />
      </div>
    </ArchFrame>
  );
}
