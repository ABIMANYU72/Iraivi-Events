import { DrawPath } from "@/components/motion/DrawPath";
import styles from "./graphics.module.css";

type RingsInterlockProps = {
  /** Width in pixels (default 140) */
  size?: number;
  className?: string;
};

/** Each ring is a full circle written as two arcs. */
const RING_LEFT = "M26 44a26 26 0 1 0 52 0a26 26 0 1 0 -52 0";
const RING_RIGHT = "M62 44a26 26 0 1 0 52 0a26 26 0 1 0 -52 0";
const GEM = "M52 12l5 6-5 6-5-6Z";

/** Two interlocking wedding rings with a small gem. They draw themselves in when they scroll into view. */
export function RingsInterlock({ size = 140, className }: RingsInterlockProps) {
  return (
    <span
      className={`${styles.accent} ${className ?? ""}`}
      style={{ display: "inline-block", width: size }}
    >
      <DrawPath
        paths={[RING_LEFT, RING_RIGHT, GEM]}
        viewBox="0 0 140 80"
        strokeWidth={2.4}
        seconds={1.4}
      />
    </span>
  );
}
