import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Section, type SectionVariant } from "@/components/ui/Section";
import { SprigDivider } from "@/components/ui/ornaments/SprigDivider";
import styles from "./StoryPull.module.css";

type StoryPullProps = {
  /** Section ID from docs/Content.md, for example "z3.about.story" */
  section: string;
  id: string;
  heading: string;
  paragraphs: string[];
  variant?: SectionVariant;
};

/**
 * The story as large serif text: the first paragraph opens with a rose-gold drop cap, and the last
 * paragraph is set apart as a pull-quote between two sprigs. The lines fade up one after another.
 */
export function StoryPull({ section, id, heading, paragraphs, variant = "ivory" }: StoryPullProps) {
  if (paragraphs.length === 0) return null;
  const [first, ...rest] = paragraphs;
  const quote = rest.length > 0 ? rest[rest.length - 1] : undefined;
  const between = rest.slice(0, -1);
  return (
    <Section variant={variant} labelledBy={id} dataSection={section} narrow>
      <SectionHeader divider="sprig" id={id} heading={heading} />
      <Reveal>
        <p className={styles.first}>{first}</p>
      </Reveal>
      {between.map((text, index) => (
        <Reveal key={text.slice(0, 30)} delay={(index + 1) * 120}>
          <p className={styles.body}>{text}</p>
        </Reveal>
      ))}
      {quote ? (
        <Reveal delay={200} className={styles.quote}>
          <SprigDivider />
          <blockquote>{quote}</blockquote>
          <SprigDivider />
        </Reveal>
      ) : null}
    </Section>
  );
}
