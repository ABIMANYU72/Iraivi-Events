import styles from "./ornaments.module.css";

type WaveBandProps = { flip?: boolean; className?: string };

/** Soft curved separator. Colour comes from the CSS color of the wrapper (set it to the next section). */
export function WaveBand({ flip, className }: WaveBandProps) {
  return (
    <svg
      className={`${styles.wave} ${flip ? styles.flip : ""} ${className ?? ""}`}
      viewBox="0 0 1440 48"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M0 48V24C240 0 480 0 720 24s480 24 720 0v24H0Z" fill="currentColor" />
    </svg>
  );
}
