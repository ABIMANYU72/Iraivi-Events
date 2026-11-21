import { PostMdx } from "@/components/sections/PostParts";
import { CarePlan } from "./CarePlan";
import { splitSections } from "./QuestionAccordion";
import styles from "./ElderGuide.module.css";

type ElderGuideProps = {
  source: string;
  lead?: string;
  /** Exact ## headings that are "Comfort & care" sections (soft green); the rest are ritual sections */
  careHeadings: string[];
  /** The ## heading whose bullet list becomes the Care Plan box */
  carePlanHeading?: string;
  components: Record<string, React.ComponentType<never>>;
};

/** Large-text, calm layout: ritual sections on cream alternate with comfort sections on soft green. */
export function ElderGuide({
  source,
  lead,
  careHeadings,
  carePlanHeading,
  components,
}: ElderGuideProps) {
  const { intro, sections } = splitSections(source);
  return (
    <div className={styles.elder}>
      <section className={styles.band} data-tone="ritual">
        <div className={styles.inner}>
          {lead ? <p className={styles.lead}>{lead}</p> : null}
          <PostMdx source={intro} extraComponents={components} />
        </div>
      </section>
      {sections.map((section) => {
        const care = careHeadings.includes(section.title);
        if (section.title === carePlanHeading) {
          const lines = section.body.split(/\r?\n/);
          const items = lines.filter((line) => line.startsWith("- ")).map((line) => line.slice(2));
          const rest = lines.filter((line) => !line.startsWith("- ")).join("\n");
          const [planIntro, note] = rest.split(/\n(?=\*\*Remember)/);
          return (
            <section key={section.title} className={styles.band} data-tone="care">
              <div className={styles.inner}>
                <CarePlan
                  title={section.title.replace(/^\d+\.\s*/, "")}
                  items={items}
                  intro={planIntro ?? ""}
                  note={note ?? ""}
                />
              </div>
            </section>
          );
        }
        return (
          <section key={section.title} className={styles.band} data-tone={care ? "care" : "ritual"}>
            <div className={styles.inner}>
              <p className={styles.chip}>{care ? "Comfort & care" : "Ritual & meaning"}</p>
              <PostMdx
                source={`## ${section.title}\n\n${section.body}`}
                extraComponents={components}
              />
            </div>
          </section>
        );
      })}
    </div>
  );
}
