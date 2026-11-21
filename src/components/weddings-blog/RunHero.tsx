import Link from "next/link";
import { ClockIllustration } from "./ClockIllustration";
import styles from "./RunSheet.module.css";

type RunHeroProps = {
  title: string;
  promise?: string;
  backHref: string;
  backLabel: string;
  meta: string;
};

/** Header for the "run sheet" layout: the clock running backwards from the muhurtham. */
export function RunHero({ title, promise, backHref, backLabel, meta }: RunHeroProps) {
  return (
    <section className={styles.hero} aria-labelledby="post-title" data-section="z3.post.hero">
      <div className={styles.heroInner}>
        <div className={styles.heroText}>
          <Link href={backHref} className={styles.heroBack}>
            ← {backLabel}
          </Link>
          <p className={styles.heroEyebrow}>Wedding day</p>
          <h1 id="post-title" className={styles.heroTitle}>
            {title}
          </h1>
          {promise ? <p className={styles.heroPromise}>{promise}</p> : null}
          <p className={styles.heroMeta}>{meta}</p>
        </div>
        <div className={styles.heroClock} aria-hidden="true">
          <ClockIllustration size={280} className={styles.clockSvg} />
          <p>Muhurtham</p>
        </div>
      </div>
    </section>
  );
}
