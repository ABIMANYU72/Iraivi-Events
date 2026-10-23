import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, Ref } from "react";
import { zoneSwitcherCopy, type ZoneEntry } from "@/config/zones";
import styles from "./ZoneRow.module.css";

type ZoneRowProps = {
  zone: ZoneEntry;
  /** The site the visitor is on: marked "You are here" and aria-current */
  current: boolean;
  /** "panel" is a row of the navbar dropdown, "card" a full-width tappable card of the mobile menu */
  variant: "panel" | "card";
  onNavigate?: () => void;
  linkRef?: Ref<HTMLAnchorElement>;
  /** Position in the list, for the staggered entrance */
  index?: number;
};

/**
 * One zone in the switcher: a round logo thumbnail (decorative; the label is the name), the label
 * in the heading font, the tagline, and an arrow that slides on hover. The current row is still a
 * link to that zone's home.
 */
export function ZoneRow({ zone, current, variant, onNavigate, linkRef, index = 0 }: ZoneRowProps) {
  return (
    <Link
      ref={linkRef}
      href={zone.href}
      className={variant === "card" ? `${styles.row} ${styles.card}` : styles.row}
      aria-current={current ? "true" : undefined}
      data-zone-id={zone.id}
      style={{ "--row-accent": zone.accent, "--i": index } as CSSProperties}
      onClick={onNavigate}
    >
      <span className={styles.thumb}>
        <Image
          src={zone.logo.src}
          alt=""
          width={zone.logo.width}
          height={zone.logo.height}
          sizes="44px"
          className={styles.image}
        />
      </span>
      <span className={styles.text}>
        <span className={styles.labelLine}>
          <span className={styles.label}>{zone.label}</span>
          {current ? <span className={styles.badge}>{zoneSwitcherCopy.here}</span> : null}
        </span>
        <span className={styles.tagline}>{zone.tagline}</span>
      </span>
      <ArrowRight aria-hidden="true" size={18} className={styles.arrow} />
    </Link>
  );
}
