"use client";

import {
  Check,
  ChevronDown,
  ChevronsDownUp,
  ChevronsUpDown,
  Printer,
  RotateCcw,
} from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";
import {
  ROADMAP_STAGES,
  ROADMAP_STORAGE_KEY,
  allTaskIds,
  tagTone,
  type RoadmapStage,
} from "./roadmapData";
import { printRoadmap } from "./printRoadmap";
import { useChecklist } from "./useChecklist";
import styles from "./Roadmap.module.css";

const ALL_IDS = allTaskIds();
const TOTAL = ALL_IDS.length;

/** The vertical countdown roadmap: collapsible stages, tick-box tasks, owner tags and risk notes. */
export function Roadmap() {
  const { checked, toggle, reset } = useChecklist(ROADMAP_STORAGE_KEY, ALL_IDS);
  // Every stage starts open so the full roadmap is readable before any script runs.
  const [open, setOpen] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(ROADMAP_STAGES.map((stage) => [stage.id, true])),
  );
  const [confirming, setConfirming] = useState(false);
  const uid = useId();

  const done = checked.size;
  const percent = TOTAL === 0 ? 0 : Math.round((done / TOTAL) * 100);

  function setAll(value: boolean) {
    setOpen(Object.fromEntries(ROADMAP_STAGES.map((stage) => [stage.id, value])));
  }

  return (
    <div className={styles.root} data-section="z3.post.roadmap">
      <div className={styles.toolbar}>
        <div className={styles.overall}>
          <p id={`${uid}-overall`} className={styles.overallText} aria-live="polite">
            <strong>
              {done} of {TOTAL}
            </strong>{" "}
            tasks done <span>({percent}%)</span>
          </p>
          <div
            className={styles.meter}
            role="progressbar"
            aria-labelledby={`${uid}-overall`}
            aria-valuemin={0}
            aria-valuemax={TOTAL}
            aria-valuenow={done}
            aria-valuetext={`${done} of ${TOTAL} tasks done`}
          >
            <span style={{ width: `${percent}%` }} />
          </div>
        </div>
        <div className={styles.actions}>
          <button type="button" onClick={() => setAll(true)}>
            <ChevronsUpDown aria-hidden="true" size={16} /> Expand all
          </button>
          <button type="button" onClick={() => setAll(false)}>
            <ChevronsDownUp aria-hidden="true" size={16} /> Collapse all
          </button>
          <button type="button" onClick={() => setConfirming(true)} disabled={done === 0}>
            <RotateCcw aria-hidden="true" size={16} /> Reset checklist
          </button>
        </div>
        {confirming ? (
          <div className={styles.confirm} role="alertdialog" aria-labelledby={`${uid}-confirm`}>
            <p id={`${uid}-confirm`}>
              Clear all {done} ticks? This only changes the checklist saved in this browser.
            </p>
            <button
              type="button"
              className={styles.danger}
              onClick={() => {
                reset();
                setConfirming(false);
              }}
            >
              Yes, reset
            </button>
            <button type="button" onClick={() => setConfirming(false)}>
              Keep my progress
            </button>
          </div>
        ) : null}
        <p className={styles.saveNote}>
          Ticks are saved on this device only. Nothing is sent anywhere. Order and customs vary by
          family and community; confirm with your priest.
        </p>
      </div>

      <ol className={styles.spine}>
        {ROADMAP_STAGES.map((stage) => (
          <Stage
            key={stage.id}
            stage={stage}
            checked={checked}
            toggle={toggle}
            isOpen={open[stage.id] ?? true}
            onToggle={() =>
              setOpen((current) => ({ ...current, [stage.id]: !(current[stage.id] ?? true) }))
            }
          />
        ))}
      </ol>
    </div>
  );
}

function Stage({
  stage,
  checked,
  toggle,
  isOpen,
  onToggle,
}: {
  stage: RoadmapStage;
  checked: ReadonlySet<string>;
  toggle: (id: string) => void;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const uid = useId();
  const ids = stage.tasks.map((task) => `${stage.id}:${task.id}`);
  const done = ids.filter((id) => checked.has(id)).length;
  const complete = done === ids.length;
  const percent = Math.round((done / ids.length) * 100);

  return (
    <li className={styles.stage} data-complete={complete} data-open={isOpen}>
      <div className={styles.marker} aria-hidden="true">
        <span className={styles.big}>{stage.label}</span>
        <span className={styles.unit}>{stage.unit}</span>
        <span className={styles.node}>{complete ? <Check size={16} strokeWidth={3} /> : null}</span>
      </div>
      <section className={styles.card} aria-labelledby={`${uid}-title`}>
        <h3 className={styles.heading} id={`${uid}-title`}>
          <button
            type="button"
            className={styles.toggle}
            aria-expanded={isOpen}
            aria-controls={`${uid}-panel`}
            onClick={onToggle}
          >
            <span className={styles.titleBlock}>
              <span className={styles.kicker}>{stage.kicker}</span>
              <span className={styles.title}>{stage.title}</span>
            </span>
            <span className={styles.count} data-complete={complete}>
              {complete ? <Check aria-hidden="true" size={14} strokeWidth={3} /> : null}
              {done} of {ids.length} completed
            </span>
            <ChevronDown aria-hidden="true" size={22} className={styles.chevron} />
          </button>
        </h3>
        <div
          className={styles.stageMeter}
          role="progressbar"
          aria-label={`${stage.title}: ${done} of ${ids.length} tasks done`}
          aria-valuemin={0}
          aria-valuemax={ids.length}
          aria-valuenow={done}
        >
          <span style={{ width: `${percent}%` }} />
        </div>
        <div id={`${uid}-panel`} className={styles.panel} hidden={!isOpen}>
          <p className={styles.intro}>{stage.intro}</p>
          <ul className={styles.tasks}>
            {stage.tasks.map((task) => {
              const id = `${stage.id}:${task.id}`;
              return (
                <li key={id}>
                  <label className={styles.task}>
                    <input type="checkbox" checked={checked.has(id)} onChange={() => toggle(id)} />
                    <span className={styles.taskText}>{task.text}</span>
                    <span className={styles.tag} data-tone={tagTone(task.tag)}>
                      {task.tag}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
          <p className={styles.risk}>
            <strong>Risk if you delay:</strong> {stage.risk}
          </p>
          <p className={styles.tip}>
            <strong>Planning tip:</strong> {stage.tip}
          </p>
          {stage.links?.length ? (
            <p className={styles.links}>
              Read next:{" "}
              {stage.links.map((link, index) => (
                <span key={link.href}>
                  {index > 0 ? " · " : ""}
                  <Link href={link.href}>{link.label}</Link>
                </span>
              ))}
            </p>
          ) : null}
        </div>
      </section>
    </li>
  );
}

/** Prints a clean copy of the roadmap (not the site navigation or the rest of the page). */
export function PrintRoadmapButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={printRoadmap}>
      <Printer aria-hidden="true" size={18} /> Print this roadmap
    </button>
  );
}
