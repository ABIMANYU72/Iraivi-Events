import { Check, X } from "lucide-react";
import { BackwardsClock } from "./RunInteractive";
import styles from "./RunSheet.module.css";

export { BackwardsClock };

type Row = {
  time: string;
  what: string;
  owner: string;
  buffer: string;
  /** "ritual": depends on the family, community and priest. "fixed": the muhurtham. */
  kind?: "ritual" | "fixed";
};

/** The hour-by-hour run sheet: a dark-header table with the day split into three parts. */
export function RunSheetTable({
  head,
  groups,
}: {
  head: string[];
  groups: Array<{ title: string; rows: Row[] }>;
}) {
  return (
    <div className={styles.sheet} data-section="z3.post.runsheet">
      <table>
        <thead>
          <tr>
            {head.map((label) => (
              <th scope="col" key={label}>
                {label}
              </th>
            ))}
          </tr>
        </thead>
        {groups.map((group) => (
          <tbody key={group.title}>
            <tr className={styles.groupRow}>
              <th scope="colgroup" colSpan={head.length}>
                {group.title}
              </th>
            </tr>
            {group.rows.map((row) => (
              <tr key={`${group.title}-${row.time}-${row.what}`} data-kind={row.kind}>
                <th scope="row">{row.time}</th>
                <td>
                  {row.what}
                  {row.kind === "ritual" ? (
                    <span className={styles.tag}>Priest confirms</span>
                  ) : null}
                </td>
                <td>{row.owner}</td>
                <td>{row.buffer}</td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}

type Role = { name: string; handles: string; confirms: string; calls: string };

/** One card per role: what they handle, what they must confirm and who they call. */
export function RoleCards({ roles }: { roles: Role[] }) {
  return (
    <div className={styles.roles} data-section="z3.post.roles">
      {roles.map((role) => (
        <article key={role.name} className={styles.role}>
          <h3>{role.name}</h3>
          <ul>
            <li>
              <span>Handles</span>
              {role.handles}
            </li>
            <li>
              <span>Must confirm</span>
              {role.confirms}
            </li>
            <li>
              <span>Calls</span>
              {role.calls}
            </li>
          </ul>
        </article>
      ))}
    </div>
  );
}

/** Two columns: tasks that can run side by side, and tasks that cannot. */
export function OverlapBox({
  overlap,
  separate,
  yesTitle = "Can overlap",
  noTitle = "Cannot overlap",
}: {
  overlap: string[];
  separate: string[];
  yesTitle?: string;
  noTitle?: string;
}) {
  return (
    <div className={styles.overlap} data-section="z3.post.overlap">
      <div data-tone="yes">
        <p className={styles.overlapTitle}>
          <Check aria-hidden="true" size={20} /> {yesTitle}
        </p>
        <ul>
          {overlap.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div data-tone="no">
        <p className={styles.overlapTitle}>
          <X aria-hidden="true" size={20} /> {noTitle}
        </p>
        <ul>
          {separate.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
