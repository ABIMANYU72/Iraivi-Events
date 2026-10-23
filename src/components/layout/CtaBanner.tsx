import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { SparkleDots } from "@/components/graphics/SparkleDots";
import styles from "./CtaBanner.module.css";

export type CtaBannerProps = {
  /** Section ID from docs/Content.md, for example "z1.shared.cta" */
  section: string;
  heading: string;
  text: string;
  buttonLabel: string;
  /** The zone's Contact page at the form, for example "/contactus#enquiry" */
  href: string;
  /** Faint line-art behind the words, for example a LotusLine; the zone chooses it */
  decoration?: ReactNode;
};

/**
 * The one closing call to action of every page: a large rounded maroon box with a thin gold border,
 * a faint watermark, a few gold sparkles, a centred heading, one line and one button. It holds no
 * form; the button goes to the zone's Contact page. Its gold sweep and the gold fill of the button
 * loop on a 2-second cycle in pure CSS while the banner is on screen (the gate around it,
 * CtaBannerGate, sets data-cta-live and hides the banner on the Contact page); hover and focus
 * make the sweep run without a rest. This banner does not use the white .btn-shine effect.
 */
export function CtaBanner({
  section,
  heading,
  text,
  buttonLabel,
  href,
  decoration,
}: CtaBannerProps) {
  const headingId = "shared-cta-heading";
  return (
    <section className={styles.wrap} aria-labelledby={headingId} data-section={section}>
      <div className={styles.box}>
        <span className={styles.sweep} aria-hidden="true" />
        {decoration ? (
          <div className={styles.watermark} aria-hidden="true">
            {decoration}
          </div>
        ) : null}
        <SparkleDots />
        <div className={styles.content}>
          <h2 id={headingId} className={styles.heading}>
            {heading}
          </h2>
          <p className={styles.text}>{text}</p>
          <Link href={href} className={styles.button} data-cta="book-call">
            <span className={styles.label}>{buttonLabel}</span>
            <ArrowRight aria-hidden="true" size={20} className={styles.arrow} />
          </Link>
        </div>
      </div>
    </section>
  );
}
