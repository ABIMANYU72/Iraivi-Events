"use client";

import { COMPRESSED_STAGES, COMPRESSED_STORAGE_KEY, compressedTaskIds } from "./roadmapData";
import { useChecklist } from "./useChecklist";
import styles from "./Roadmap.module.css";

const IDS = compressedTaskIds();

/** The three-month fast track: four short stages with their own tick boxes, saved on this device only. */
export function CompressedPlan() {
  const { checked, toggle } = useChecklist(COMPRESSED_STORAGE_KEY, IDS);
  return (
    <div className={styles.fast} data-section="z3.post.threemonth">
      <p className={styles.fastTag}>Fast track · 3 months</p>
      <div className={styles.fastGrid}>
        {COMPRESSED_STAGES.map((stage) => {
          const done = stage.tasks.filter((_, i) => checked.has(`${stage.id}:${i}`)).length;
          return (
            <section key={stage.id} className={styles.fastCard}>
              <h3>{stage.title}</h3>
              <p className={styles.fastCount} aria-live="polite">
                {done} of {stage.tasks.length} done
              </p>
              <ul>
                {stage.tasks.map((task, i) => {
                  const id = `${stage.id}:${i}`;
                  return (
                    <li key={id}>
                      <label>
                        <input
                          type="checkbox"
                          checked={checked.has(id)}
                          onChange={() => toggle(id)}
                        />
                        <span>{task}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
              {stage.note ? (
                <p className={styles.fastNote}>
                  <strong>Why these come first:</strong> {stage.note}
                </p>
              ) : null}
            </section>
          );
        })}
      </div>
    </div>
  );
}
