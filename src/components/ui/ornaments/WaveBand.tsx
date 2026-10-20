import styles from "./ornaments.module.css";

export type WaveVariant = "soft" | "scalloped" | "diagonal";

type WaveBandProps = { flip?: boolean; variant?: WaveVariant; className?: string };

// 36 half-circles across the 1440-wide band, joined into one path
const SCALLOPS = `M0 48V28${"a20 20 0 0 1 40 0".repeat(36)}V48Z`;

const PATHS: Record<WaveVariant, string> = {
  soft: "M0 48V24C240 0 480 0 720 24s480 24 720 0v24H0Z",
  scalloped: SCALLOPS,
  diagonal: "M0 48L1440 4V48Z",
};

/**
 * Separator between two sections: a soft wave (default), a scalloped edge or a diagonal cut.
 * Colour comes from the CSS color of the wrapper (set it to the next section).
 */
export function WaveBand({ flip, variant = "soft", className }: WaveBandProps) {
  return (
    <svg
      className={`${styles.wave} ${flip ? styles.flip : ""} ${className ?? ""}`}
      viewBox="0 0 1440 48"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d={PATHS[variant]} fill="currentColor" />
    </svg>
  );
}
