import type { ReactNode } from "react";
import { LeafIllustration } from "./LeafIllustration";
import { BatchCalc, Checklist, GuestTabs } from "./MenuInteractive";
import styles from "./MenuPost.module.css";

export { BatchCalc, Checklist, GuestTabs };

/** The banana-leaf menu card: a bordered card with a leaf drawing and the menu in groups. */
export function MenuCard({
  title,
  subtitle,
  groups,
  note,
}: {
  title: string;
  subtitle: string;
  groups: Array<{ title: string; items: string[] }>;
  note: string;
}) {
  return (
    <figure className={styles.menuCard} data-section="z3.post.menucard">
      <div className={styles.menuFrame}>
        <LeafIllustration className={styles.menuLeaf} size={200} />
        <p className={styles.menuSub}>{subtitle}</p>
        <figcaption className={styles.menuTitle}>{title}</figcaption>
        <span className={styles.menuRule} aria-hidden="true" />
        <div className={styles.menuCols}>
          {groups.map((group) => (
            <section key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <p className={styles.menuNote}>{note}</p>
      </div>
    </figure>
  );
}

/** Wraps a markdown table in the standard scrolling, branded table frame. */
export function DataTable({ children }: { children?: ReactNode }) {
  return <div className={styles.table}>{children}</div>;
}

/** A table whose "?" cells are figures only the business can supply; they show as a plain "to be added" chip. */
export function FillTable({
  head,
  rows,
  total,
}: {
  head: string[];
  rows: string[][];
  total?: string;
}) {
  const cell = (value: string) =>
    value === "?" ? <span className={styles.chip}>To be added</span> : value;
  return (
    <div className={styles.table}>
      <table>
        <thead>
          <tr>
            {head.map((label) => (
              <th key={label}>{label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((value, index) => (
                <td key={`${row[0]}-${index}`}>{cell(value)}</td>
              ))}
            </tr>
          ))}
          {total ? (
            <tr className={styles.totalRow}>
              <td>{total}</td>
              <td>
                <span className={styles.chip}>To be added</span>
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
}
