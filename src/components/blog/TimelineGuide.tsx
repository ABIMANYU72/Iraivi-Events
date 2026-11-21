import { PostMdx } from "@/components/sections/PostParts";
import { splitSections } from "./QuestionAccordion";
import styles from "./TimelineGuide.module.css";

type Components = Record<string, React.ComponentType<never>>;

type Milestone = {
  /** "90" or "Day" */
  dot: string;
  unit: string;
  title: string;
  groups: Array<{ label: string; items: string[] }>;
  risk: string;
};

/** Reads the "### 90 days before — Start planning" blocks into milestones. */
function parseMilestones(body: string): { intro: string; milestones: Milestone[] } {
  const parts = body.split(/^###\s+/m);
  const intro = (parts.shift() ?? "").trim();
  const milestones = parts.map((part) => {
    const lines = part.split(/\r?\n/);
    const heading = lines.shift() ?? "";
    const [when = "", title = ""] = heading.split(/\s+—\s+/);
    const number = /^(\d+)\s+days?\s+before/i.exec(when);
    const groups: Milestone["groups"] = [];
    let risk = "";
    for (const line of lines) {
      const riskMatch = /^\*\*Risk if you delay:\*\*\s*(.*)$/.exec(line);
      const label = /^\*\*(.+?)\*\*\s*$/.exec(line);
      if (riskMatch) risk = riskMatch[1] ?? "";
      else if (label?.[1]) groups.push({ label: label[1], items: [] });
      else if (line.startsWith("- ") && groups.length > 0) groups.at(-1)!.items.push(line.slice(2));
    }
    return {
      dot: number ? (number[1] ?? "") : "★",
      unit: number ? (number[1] === "1" ? "day" : "days") : "",
      title: `${when.trim()} · ${title.trim()}`,
      groups,
      risk,
    };
  });
  return { intro, milestones };
}

function Timeline({ milestones }: { milestones: Milestone[] }) {
  return (
    <ol className={styles.timeline} data-section="booking-timeline">
      {milestones.map((milestone, index) => (
        <li key={milestone.title} className={styles.stop}>
          <span className={styles.dot} data-final={milestone.dot === "★"} aria-hidden="true">
            <strong>{milestone.dot}</strong>
            <small>{milestone.unit}</small>
          </span>
          <details className={styles.card} open={index === 0}>
            <summary className={styles.summary}>
              <span>{milestone.title}</span>
              <span className={styles.chevron} aria-hidden="true" />
            </summary>
            <div className={styles.body}>
              {milestone.groups.map((group) => (
                <div key={group.label} className={styles.group}>
                  <p className={styles.groupLabel}>{group.label}</p>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
              {milestone.risk ? (
                <p className={styles.risk}>
                  <strong>Risk if you delay:</strong> {milestone.risk}
                </p>
              ) : null}
            </div>
          </details>
        </li>
      ))}
    </ol>
  );
}

/** Vertical timeline body: dots down a line, each opening a card; the "Short on time?" section is a red box. */
export function TimelineGuide({ source, components }: { source: string; components: Components }) {
  const { intro, sections } = splitSections(source);
  return (
    <div className={styles.page}>
      <PostMdx source={intro} extraComponents={components} />
      {sections.map((section) => {
        const number = /^(\d+)\./.exec(section.title)?.[1];
        if (number === "3") {
          const { intro: lead, milestones } = parseMilestones(section.body);
          return (
            <section key={section.title} className={styles.block}>
              <PostMdx source={`## ${section.title}\n\n${lead}`} extraComponents={components} />
              <Timeline milestones={milestones} />
            </section>
          );
        }
        return (
          <section
            key={section.title}
            className={styles.block}
            data-kind={number === "5" ? "urgent" : undefined}
          >
            <PostMdx
              source={`## ${section.title}\n\n${section.body}`}
              extraComponents={components}
            />
          </section>
        );
      })}
    </div>
  );
}
