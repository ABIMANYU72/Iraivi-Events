import { RingsInterlock } from "@/components/graphics/RingsInterlock";
import styles from "./Journal.module.css";

/** Editorial header for the weddings journal: big serif type beside a stack of invitation-style cards. */
export function JournalHero({ intro }: { intro: string }) {
  return (
    <section className={styles.hero} aria-labelledby="blog-title" data-section="z3.blog.hero">
      <span className={styles.orb} aria-hidden="true" />
      <div className={styles.heroInner}>
        <div className={styles.heroText}>
          <p className={styles.eyebrow}>
            <span aria-hidden="true" /> The Wedding Journal
          </p>
          <h1 id="blog-title" className={styles.title}>
            Ideas &amp; <em>advice</em> for the big day
          </h1>
          <p className={styles.intro}>{intro}</p>
          <ul className={styles.pills}>
            {["Timelines", "Budgets", "Venues", "Day-of plans"].map((pill) => (
              <li key={pill}>{pill}</li>
            ))}
          </ul>
        </div>
        <div className={styles.stack} aria-hidden="true">
          <div className={`${styles.paper} ${styles.paperBack}`} />
          <div className={`${styles.paper} ${styles.paperMid}`} />
          <div className={`${styles.paper} ${styles.paperFront}`}>
            <RingsInterlock size={120} />
            <span className={styles.paperRule} />
            <p className={styles.paperLine}>Together with their families</p>
            <p className={styles.paperName}>Planned with care</p>
            <p className={styles.paperLine}>Mayiladuthurai</p>
          </div>
        </div>
      </div>
    </section>
  );
}
