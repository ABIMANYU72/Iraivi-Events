import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { cx } from "@/lib/utils";
import styles from "./GoldButton.module.css";

type GoldButtonProps = {
  label: string;
  href: string;
  /** Full width, for the mobile menu */
  fullWidth?: boolean;
  className?: string;
  onClick?: () => void;
};

/**
 * The golden, glossy "Back to Iraivi Events" button of Zones 2 and 3. The label and link come from
 * the zone. A shine streak crosses it once on first load and once on hover.
 */
export function GoldButton({ label, href, fullWidth, className, onClick }: GoldButtonProps) {
  return (
    <Link
      href={href}
      className={cx(styles.gold, fullWidth && styles.full, className)}
      data-cta="back-to-site"
      onClick={onClick}
    >
      <ArrowLeft aria-hidden="true" size={16} className={styles.arrow} />
      <span className={styles.label}>{label}</span>
      <span aria-hidden="true" className={styles.shine} />
    </Link>
  );
}
