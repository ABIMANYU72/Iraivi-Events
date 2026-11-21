import { Download } from "lucide-react";
import Link from "next/link";
import { SplitBar } from "./BudgetParts";
import styles from "./BudgetPost.module.css";

type BudgetHeroProps = {
  title: string;
  promise?: string;
  backHref: string;
  backLabel: string;
  meta: string;
  downloadHref?: string;
};

/** Header for the "budget worksheet" layout: ledger-paper ground with the split bar running under the title. */
export function BudgetHero({
  title,
  promise,
  backHref,
  backLabel,
  meta,
  downloadHref,
}: BudgetHeroProps) {
  return (
    <section className={styles.hero} aria-labelledby="post-title" data-section="z3.post.hero">
      <div className={styles.heroInner}>
        <Link href={backHref} className={styles.heroBack}>
          ← {backLabel}
        </Link>
        <p className={styles.heroEyebrow}>Budget</p>
        <h1 id="post-title" className={styles.heroTitle}>
          {title}
        </h1>
        {promise ? <p className={styles.heroPromise}>{promise}</p> : null}
        <div className={styles.heroBar}>
          <SplitBar compact />
        </div>
        <div className={styles.heroRow}>
          {downloadHref ? (
            <a href={downloadHref} download className={styles.heroButton}>
              <Download aria-hidden="true" size={18} /> Budget worksheet (Excel)
            </a>
          ) : null}
          <p className={styles.heroMeta}>{meta}</p>
        </div>
      </div>
    </section>
  );
}
