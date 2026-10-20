import { SceneMandapam } from "@/components/graphics/SceneMandapam";
import { FloatLoop } from "@/components/motion/FloatLoop";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Section, type SectionVariant } from "@/components/ui/Section";
import { ArchFrame } from "@/components/ui/ornaments/ArchFrame";
import { LotusMark } from "@/components/ui/ornaments/LotusMark";
import styles from "./AboutStory.module.css";

type AboutStoryProps = {
  /** Section ID from docs/Content.md, for example "z1.about.story" */
  section: string;
  id: string;
  heading: string;
  paragraphs: string[];
  variant?: SectionVariant;
};

/**
 * Two columns: the story on the left, the first paragraph opening with a large gold drop cap, and
 * a framed arch illustration on the right with a gold circle that floats beside it.
 */
export function AboutStory({
  section,
  id,
  heading,
  paragraphs,
  variant = "sandal",
}: AboutStoryProps) {
  if (paragraphs.length === 0) return null;
  return (
    <Section variant={variant} labelledBy={id} dataSection={section}>
      <div className={styles.grid}>
        <div className={styles.text}>
          <SectionHeader id={id} heading={heading} align="start" />
          {paragraphs.map((text, index) => (
            <Reveal key={text.slice(0, 40)} delay={index * 120}>
              <p className={index === 0 ? styles.first : undefined}>{text}</p>
            </Reveal>
          ))}
        </div>
        <div className={styles.art}>
          <div className={styles.frame} aria-hidden="true">
            <ArchFrame aspectRatio="4 / 5">
              <SceneMandapam className={styles.scene} />
            </ArchFrame>
          </div>
          <FloatLoop className={styles.circle} distance={8} seconds={7}>
            <span className={styles.circleInner}>
              <LotusMark size={36} />
            </span>
          </FloatLoop>
        </div>
      </div>
    </Section>
  );
}
