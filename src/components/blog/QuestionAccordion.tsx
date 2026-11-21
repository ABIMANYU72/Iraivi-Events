import { PostMdx } from "@/components/sections/PostParts";
import styles from "./QuestionAccordion.module.css";

type Section = { title: string; body: string };

/** Splits a post at its "## " headings. Text before the first heading is the intro. */
export function splitSections(source: string): { intro: string; sections: Section[] } {
  const intro: string[] = [];
  const sections: Section[] = [];
  let current: { title: string; lines: string[] } | null = null;
  for (const line of source.split(/\r?\n/)) {
    const match = /^##\s+(.+?)\s*#*\s*$/.exec(line);
    if (match?.[1]) {
      if (current) sections.push({ title: current.title, body: current.lines.join("\n").trim() });
      current = { title: match[1], lines: [] };
    } else if (current) {
      current.lines.push(line);
    } else {
      intro.push(line);
    }
  }
  if (current) sections.push({ title: current.title, body: current.lines.join("\n").trim() });
  return { intro: intro.join("\n").trim(), sections };
}

const isQuestion = (title: string) => /^\d+\.\s/.test(title) || /^Frequently/i.test(title);

/** Question blocks that open on click. Sections that are not questions stay open as plain blocks. */
export function QuestionAccordion({
  sections,
  components,
}: {
  sections: Section[];
  components: Record<string, React.ComponentType<never>>;
}) {
  const firstQuestion = sections.findIndex((section) => isQuestion(section.title));
  return (
    <div className={styles.list} data-section="question-accordion">
      {sections.map((section, index) => {
        if (!isQuestion(section.title)) {
          return (
            <section key={section.title} className={styles.plain}>
              <PostMdx
                source={`## ${section.title}\n\n${section.body}`}
                extraComponents={components}
              />
            </section>
          );
        }
        const numbered = /^(\d+)\.\s+(.*)$/.exec(section.title);
        const open = index === firstQuestion;
        return (
          <details key={section.title} className={styles.item} open={open}>
            <summary className={styles.summary}>
              <span className={styles.badge} aria-hidden="true">
                {numbered ? numbered[1] : "?"}
              </span>
              <span className={styles.question}>{numbered ? numbered[2] : section.title}</span>
              <span className={styles.chevron} aria-hidden="true" />
            </summary>
            <div className={styles.answer}>
              <PostMdx source={section.body} extraComponents={components} />
            </div>
          </details>
        );
      })}
    </div>
  );
}
