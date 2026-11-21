import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import styles from "./AboutStory.module.css";

type AboutStoryProps = {
  /** Section ID from docs/Content.md, for example "z2.about.story" */
  section: string;
  eyebrow: string;
  heading: string;
  lead: string;
  chapters: Array<{ title: string; text: string[] }>;
  promiseHeading: string;
  promise: Array<{ title: string; text: string }>;
};

/**
 * The long About story: our history, why the idea came and what we promise, as numbered chapters
 * on a gold thread, then four promises. Plain scrolling, no sticky cards.
 */
export function AboutStory({
  section,
  eyebrow,
  heading,
  lead,
  chapters,
  promiseHeading,
  promise,
}: AboutStoryProps) {
  return (
    <Section variant="sandal" dataSection={section} labelledBy="about-story-title">
      <header className={styles.head}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <Heading level={2} id="about-story-title">
          {heading}
        </Heading>
        <p className={styles.lead}>{lead}</p>
      </header>
      <ol className={styles.chapters}>
        {chapters.map((chapter, index) => (
          <li key={chapter.title}>
            <Reveal direction="up" distance={20}>
              <article className={styles.article}>
                <span className={styles.numeral} aria-hidden="true">
                  {index + 1}
                </span>
                <Heading level={3} size={3}>
                  {chapter.title}
                </Heading>
                {chapter.text.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
      <div className={styles.promise}>
        <Heading level={3} size={3}>
          {promiseHeading}
        </Heading>
        <ul className={styles.promiseGrid}>
          {promise.map((item) => (
            <li key={item.title} className={`card-surface ${styles.promiseItem}`}>
              <h4>{item.title}</h4>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

type AboutClosingProps = {
  section: string;
  heading: string;
  text: string;
  call: { label: string; href: string };
  enquire: { label: string; href: string };
};

/** A maroon call-to-action band that closes the About page */
export function AboutClosing({ section, heading, text, call, enquire }: AboutClosingProps) {
  return (
    <Section variant="maroon" dataSection={section} labelledBy="about-closing-title" narrow>
      <div className={styles.closing}>
        <Heading level={2} id="about-closing-title">
          {heading}
        </Heading>
        <p>{text}</p>
        <div className={styles.actions}>
          <Button href={call.href} variant="primary">
            {call.label}
          </Button>
          <Button href={enquire.href} variant="secondary">
            {enquire.label}
          </Button>
        </div>
      </div>
    </Section>
  );
}
