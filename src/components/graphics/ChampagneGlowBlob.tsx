import styles from "./ChampagneGlowBlob.module.css";

type ChampagneGlowBlobProps = {
  /** Which corner the main blob sits in; the others balance it */
  anchor?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  className?: string;
};

/**
 * Soft rose-gold light blobs for behind a hero or card. Radial gradients only (no blur filter),
 * so they cost almost nothing to paint. Fills its parent; decorative.
 */
export function ChampagneGlowBlob({ anchor = "top-right", className }: ChampagneGlowBlobProps) {
  return (
    <div className={`${styles.blobs} ${className ?? ""}`} data-anchor={anchor} aria-hidden="true">
      <span className={styles.main} />
      <span className={styles.second} />
      <span className={styles.third} />
    </div>
  );
}
