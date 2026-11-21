import { Download, FileText } from "lucide-react";
import { CompressedPlan } from "./CompressedPlan";
import { PrintRoadmapButton, Roadmap } from "./Roadmap";
import { allTaskIds } from "./roadmapData";
import styles from "./Roadmap.module.css";

export { CompressedPlan, Roadmap };

const PDF_HREF = "/downloads/iraivi-tamil-wedding-planning-checklist.pdf";

/** Prominent download section for the generated PDF, plus the print action for the on-page roadmap. */
export function ChecklistDownload() {
  return (
    <aside
      className={styles.download}
      data-section="z3.post.download"
      aria-labelledby="checklist-download-title"
    >
      <span className={styles.downloadIcon} aria-hidden="true">
        <FileText size={32} />
      </span>
      <div>
        <h3 id="checklist-download-title">Download Your Tamil Wedding Planning Checklist</h3>
        <p>
          Keep every important wedding task organised with this printable countdown checklist.
          Assign responsibilities, track completed tasks and review pending arrangements with your
          family.
        </p>
        <p className={styles.downloadMeta}>
          A4 PDF, 4 pages, {allTaskIds().length} tasks with FAMILY and PLANNER tags.
        </p>
      </div>
      <div className={styles.downloadButtons}>
        <a
          href={PDF_HREF}
          download
          className={styles.primary}
          aria-label="Download the printable Tamil wedding planning checklist as a PDF (4 pages)"
        >
          <Download aria-hidden="true" size={18} /> Download Printable Checklist (PDF)
        </a>
        <PrintRoadmapButton className={styles.secondary} />
      </div>
    </aside>
  );
}
