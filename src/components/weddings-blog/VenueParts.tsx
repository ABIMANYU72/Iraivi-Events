import { Download, FileText } from "lucide-react";
import { VenueScorer } from "./VenueInteractive";
import { weightedPoints, weightedTotal } from "./venueScoring";
import styles from "./VenuePost.module.css";

export { VenueScorer };

const PDF_HREF = "/downloads/iraivi-wedding-venue-site-visit-checklist.pdf";

/** Download card for the printable site-visit sheet. */
export function PdfDownload({
  title,
  line,
  href = PDF_HREF,
  meta = "2 pages",
}: {
  title: string;
  line: string;
  href?: string;
  meta?: string;
}) {
  return (
    <aside className={styles.pdf} data-section="z3.post.pdf">
      <span className={styles.pdfIcon} aria-hidden="true">
        <FileText size={30} />
      </span>
      <div>
        <p className={styles.pdfTitle}>{title}</p>
        <p>{line}</p>
      </div>
      <a href={href} download className={styles.pdfButton}>
        <Download aria-hidden="true" size={18} /> Download PDF
        <span className={styles.srOnly}> ({meta})</span>
      </a>
    </aside>
  );
}

type Decision = { title: string; lead: string; points: string[]; note: string };

/** The "Decide first" box: four numbered decisions. */
export function DecideBox({ items }: { items: Decision[] }) {
  return (
    <div className={styles.decide} data-section="z3.post.decide">
      <p className={styles.decideTag}>Decide first</p>
      <ol>
        {items.map((item) => (
          <li key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.lead}</p>
            <ul>
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p className={styles.decideNote}>{item.note}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Worked capacity example: main hall vs dining hall, with the batch count worked out in code. */
export function CapacityExample({
  hall,
  dining,
  guests,
}: {
  hall: number;
  dining: number;
  guests: number;
}) {
  const exact = guests / dining;
  const batches = Math.ceil(exact);
  return (
    <div className={styles.capacity} data-section="z3.post.capacity">
      <div className={styles.capBars}>
        <div>
          <span>Main hall seating</span>
          <div className={styles.capBar} style={{ width: "100%" }}>
            <strong>{hall}</strong>
          </div>
        </div>
        <div>
          <span>Dining hall seating</span>
          <div
            className={`${styles.capBar} ${styles.capBarDining}`}
            style={{ width: `${(dining / hall) * 100}%` }}
          >
            <strong>{dining}</strong>
          </div>
        </div>
        <p>
          Expected wedding attendance: <strong>{guests} guests</strong>
        </p>
      </div>
      <div className={styles.capResult}>
        <p>
          {guests} ÷ {dining} = {exact.toFixed(2)}
        </p>
        <p className={styles.capBatches}>
          <strong>{batches}</strong> serving batches
        </p>
        <p className={styles.capNote}>
          At least {batches} batches, assuming all {guests} guests need a meal and the seating
          arrangement stays the same.
        </p>
      </div>
    </div>
  );
}

/** Ten numbered questions with a short note on what to ask for. */
export function NumberedQs({ items }: { items: Array<{ q: string; a: string }> }) {
  return (
    <ol className={styles.qs} data-section="z3.post.questions">
      {items.map((item) => (
        <li key={item.q}>
          <div>
            <strong>{item.q}</strong>
            <p>{item.a}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Warning signs in a coloured box. */
export function RedFlagBox({ items }: { items: Array<{ t: string; d: string }> }) {
  return (
    <div className={styles.flags} data-section="z3.post.redflags" role="note">
      <p className={styles.flagsTitle}>Red flags</p>
      <ul>
        {items.map((item) => (
          <li key={item.t}>
            <strong>{item.t}</strong>
            <span>{item.d}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Side-by-side scoring of halls. The totals are calculated here, never typed in. */
export function HallCompare({
  criteria,
  halls,
}: {
  criteria: Array<{ name: string; weight: number }>;
  halls: Array<{ name: string; scores: number[] }>;
}) {
  const weights = criteria.map((c) => c.weight);
  const totals = halls.map((hall) => weightedTotal(hall.scores, weights));
  const best = Math.max(...totals);
  return (
    <div className={styles.compare} data-section="z3.post.compare">
      <table>
        <thead>
          <tr>
            <th scope="col">Criteria</th>
            <th scope="col">Weight</th>
            {halls.map((hall) => (
              <th scope="col" key={hall.name}>
                {hall.name}
                <small> score</small>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {criteria.map((criterion, row) => (
            <tr key={criterion.name}>
              <th scope="row">{criterion.name}</th>
              <td>{criterion.weight}</td>
              {halls.map((hall) => (
                <td key={hall.name}>
                  {hall.scores[row]}
                  <small>
                    {" "}
                    = {weightedPoints(hall.scores[row] ?? 0, criterion.weight).toFixed(1)}
                  </small>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row">Total out of 100</th>
            <td>100</td>
            {totals.map((total, i) => (
              <td key={halls[i]!.name} data-best={total === best}>
                {total.toFixed(1)}
              </td>
            ))}
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
