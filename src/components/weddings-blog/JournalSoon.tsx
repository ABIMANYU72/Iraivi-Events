import { CalendarHeart, ListChecks, MapPin, Wallet } from "lucide-react";
import styles from "./Journal.module.css";

const CHAPTERS = [
  { icon: CalendarHeart, title: "Planning timelines", line: "What to settle, month by month." },
  { icon: Wallet, title: "Budgets", line: "Where the money goes, and where to save." },
  { icon: MapPin, title: "Venues", line: "Questions to ask before you book a hall." },
  {
    icon: ListChecks,
    title: "Wedding-day schedules",
    line: "A calm run of the day, hour by hour.",
  },
];

/** Table of contents for guides still being written, on a deep teal band. */
export function JournalSoon({ message, enquiryHref }: { message: string; enquiryHref: string }) {
  return (
    <div className={styles.soon} data-section="z3.blog.soon">
      <div className={styles.soonHead}>
        <p className={styles.soonKicker}>Contents</p>
        <h2>Chapters in the making</h2>
        <p>{message}</p>
      </div>
      <ol className={styles.chapters}>
        {CHAPTERS.map(({ icon: Icon, title, line }, i) => (
          <li key={title} style={{ animationDelay: `${i * 110}ms` }}>
            <span className={styles.chNo}>{String(i + 1).padStart(2, "0")}</span>
            <Icon aria-hidden="true" size={24} className={styles.chIcon} />
            <div>
              <h3>{title}</h3>
              <p>{line}</p>
            </div>
            <span className={styles.chBadge}>Soon</span>
          </li>
        ))}
      </ol>
      <p className={styles.soonHelp}>
        Planning now? <a href={enquiryHref}>Talk to our team</a> and we will guide you directly.
      </p>
    </div>
  );
}
