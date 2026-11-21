import { PostMdx } from "@/components/sections/PostParts";
import { splitSections } from "./QuestionAccordion";
import styles from "./StoryGuide.module.css";

type Components = Record<string, React.ComponentType<never>>;

/** Story layout: chapters with large numerals, pull quotes, and a practical box at the end. */
export function StoryGuide({ source, components }: { source: string; components: Components }) {
  const { intro, sections } = splitSections(source);
  return (
    <div className={styles.story}>
      <div className={styles.opening}>
        <PostMdx source={intro} extraComponents={components} />
      </div>
      {sections.map((section) => {
        const chapter = /^Chapter ([IVX]+)\s+[–-]\s+(.*)$/.exec(section.title);
        if (chapter) {
          const [, numeral = "", title = ""] = chapter;
          const [name, subtitle] = title.split(/:\s+/);
          return (
            <section key={section.title} className={styles.chapter}>
              <header className={styles.chapterHead}>
                <span className={styles.numeral} aria-hidden="true">
                  {numeral}
                </span>
                <div>
                  <p className={styles.chapterLabel}>Chapter {numeral}</p>
                  <h2>{name}</h2>
                  {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
                </div>
              </header>
              <PostMdx source={section.body} extraComponents={components} />
            </section>
          );
        }
        const kind = /^Visiting the Temple/.test(section.title)
          ? "visit"
          : /^A Closing Reflection/.test(section.title)
            ? "reflection"
            : "plain";
        return (
          <section key={section.title} className={styles[kind]}>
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
