import type { LucideIcon } from "lucide-react";
import styles from "./IconBadge.module.css";

type IconBadgeProps = {
  icon: LucideIcon;
  /** Circle, or an arch (round top, flat bottom) */
  shape?: "circle" | "arch";
  /** Outer size in pixels (default 56) */
  size?: number;
  /** "light" is a sandal badge with a maroon icon; "solid" is a maroon badge with an ivory icon */
  tone?: "light" | "solid";
  className?: string;
};

/** A lucide icon on a circle or arch with a thin gold ring. Decorative: hidden from assistive technology. */
export function IconBadge({
  icon: Icon,
  shape = "circle",
  size = 56,
  tone = "light",
  className,
}: IconBadgeProps) {
  return (
    <span
      className={`${styles.badge} ${className ?? ""}`}
      data-shape={shape}
      data-tone={tone}
      style={{ width: size, height: shape === "arch" ? size * 1.2 : size }}
      aria-hidden="true"
    >
      <Icon size={Math.round(size * 0.46)} strokeWidth={1.75} />
    </span>
  );
}
