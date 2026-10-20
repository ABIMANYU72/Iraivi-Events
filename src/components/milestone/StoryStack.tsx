import { Heading } from "@/components/ui/Heading";
import { Section, type SectionVariant } from "@/components/ui/Section";
import styles from "./StoryStack.module.css";

type StoryStackProps = {
  /** Section ID from docs/Content.md, for example "z2.about.story" */
  section: string;
  points: Array<{ title: string; text: string }>;
  variant?: SectionVariant;
};

/**
 * Approach, Commitment and Experience as three cards that stack as you scroll (CSS sticky, so no
 * script): each card sticks a little lower than the one before and the next slides over it. On
 * phones they are an ordinary list. A gold numeral sits on each card's edge.
 */
export function StoryStack({ section, points, variant = "sandal" }: StoryStackProps) {
  if (points.length === 0) return null;
  return (
    <Section variant={variant} dataSection={section} narrow>
      <ol className={styles.stack}>
        {points.map((point, index) => (
          <li
            key={point.title}
            className={styles.slot}
            style={{ "--n": index } as React.CSSProperties}
          >
            <article className={`card-surface ${styles.card}`}>
              <span className={styles.numeral} aria-hidden="true">
                {index + 1}
              </span>
              <Heading level={2} size={2}>
                {point.title}
              </Heading>
              <p>{point.text}</p>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
