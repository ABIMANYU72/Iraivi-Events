import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { cx } from "@/lib/utils";
import styles from "./GoldButton.module.css";

type GoldButtonProps = {
  label: string;
  href: string;
  /** Full width, for the mobile menu */
  fullWidth?: boolean;
  className?: string;
  onClick?: () => void;
  /** Start of the glow sweep within its 2-second cycle, in ms (the navbar buttons are half a cycle apart) */
  delay?: number;
};

/**
 * The golden, glossy "Back to Iraivi Events" button of Zones 2 and 3. The label and link come from
 * the zone. The shared glow sweep (.btn-shine) loops across it every 2 seconds; one lift on hover.
 */
export function GoldButton({
  label,
  href,
  fullWidth,
  className,
  onClick,
  delay = 0,
}: GoldButtonProps) {
  return (
    <Link
      href={href}
      className={cx("btn-shine", styles.gold, fullWidth && styles.full, className)}
      style={{ "--shine-delay": `${delay}ms` } as CSSProperties}
      data-cta="back-to-site"
      onClick={onClick}
    >
      <ArrowLeft aria-hidden="true" size={16} className={styles.arrow} />
      <span className={styles.label}>{label}</span>
    </Link>
  );
}
