import { Download, FileSpreadsheet } from "lucide-react";
import { BudgetTabs, BudgetWorksheet, ExtraGuests } from "./BudgetInteractive";
import { BUDGET_SPLIT } from "./budgetSplit";
import styles from "./BudgetPost.module.css";

export { BudgetTabs, BudgetWorksheet, ExtraGuests };

/** The colour-coded horizontal split bar, with a legend so colour is never the only cue. */
export function SplitBar({ compact = false }: { compact?: boolean }) {
  return (
    <figure className={styles.split} data-compact={compact} data-section="z3.post.splitbar">
      <div
        className={styles.bar}
        role="img"
        aria-label={`Suggested split of the base budget: ${BUDGET_SPLIT.map((row) => `${row.name} ${row.share} percent`).join(", ")}`}
      >
        {BUDGET_SPLIT.map((row, index) => (
          <span
            key={row.name}
            className={`${styles.seg} ${styles[`seg${index}`]}`}
            style={{ flexGrow: row.share }}
          >
            {row.share >= 8 ? `${row.share}%` : ""}
          </span>
        ))}
      </div>
      {compact ? null : (
        <>
          <ul className={styles.legend}>
            {BUDGET_SPLIT.map((row, index) => (
              <li key={row.name}>
                <span className={`${styles.swatch} ${styles[`seg${index}`]}`} aria-hidden="true" />
                <span>{row.name}</span>
                <strong>{row.share}%</strong>
              </li>
            ))}
            <li className={styles.legendTotal}>
              <span className={styles.swatchHatch} aria-hidden="true" />
              <span>Contingency, kept separate on top</span>
              <strong>+10%</strong>
            </li>
          </ul>
          <figcaption>
            Total base budget 100%. A starting hypothesis to replace with your own quotations.
          </figcaption>
        </>
      )}
    </figure>
  );
}

/** Download card for the spreadsheet. */
export function DownloadCard({
  title,
  line,
  href,
  buttonLabel,
  meta,
}: {
  title: string;
  line: string;
  href: string;
  buttonLabel: string;
  meta: string;
}) {
  return (
    <aside className={styles.download} data-section="z3.post.download">
      <span className={styles.downloadIcon} aria-hidden="true">
        <FileSpreadsheet size={30} />
      </span>
      <div>
        <p className={styles.downloadTitle}>{title}</p>
        <p>{line}</p>
      </div>
      <a href={href} download className={styles.downloadButton}>
        <Download aria-hidden="true" size={18} /> {buttonLabel}
        <span className={styles.srOnly}> ({meta})</span>
      </a>
    </aside>
  );
}
