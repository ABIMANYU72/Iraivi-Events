import type { CSSProperties } from "react";
import styles from "./BigPhone.module.css";

type BigPhoneProps = {
  /** The number as people read it, for example "+91 99628 40408" */
  display: string;
  href: string;
};

/** The phone number as one large tap target. Its characters fade in one after another on load. */
export function BigPhone({ display, href }: BigPhoneProps) {
  return (
    <a href={href} className={styles.phone} aria-label={display}>
      {Array.from(display).map((char, index) => (
        <span
          key={`${index}-${char}`}
          className={styles.char}
          aria-hidden="true"
          style={{ "--i": index } as CSSProperties}
        >
          {char === " " ? " " : char}
        </span>
      ))}
    </a>
  );
}
