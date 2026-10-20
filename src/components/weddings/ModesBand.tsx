import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { SprigMark } from "@/components/ui/ornaments/SprigMark";
import { WaveBand } from "@/components/ui/ornaments/WaveBand";
import styles from "./ModesBand.module.css";

type ModesBandProps = {
  /** Section ID from docs/Content.md, for example "z3.home.modes" */
  section: string;
  id: string;
  heading: string;
  items: Array<{ title: string; text: string; meta?: string }>;
  action?: { label: string; href: string };
  /** Background of the section above and below, so the diagonal cuts match */
  above?: "ivory" | "sandal";
  below?: "ivory" | "sandal";
};

/**
 * The page's teal contrast band: a diagonal cut above and below, three cards in ivory text that
 * slide in alternately from below and above, white sprig outlines behind, and a rose-gold underline
 * that draws under a card's title on hover.
 */
export function ModesBand({
  section,
  id,
  heading,
  items,
  action,
  above = "sandal",
  below = "ivory",
}: ModesBandProps) {
  if (items.length === 0) return null;
  return (
    <>
      <div className={styles.edge} data-tone={above} aria-hidden="true">
        <WaveBand variant="diagonal" />
      </div>
      <Section variant="secondary" labelledBy={id} dataSection={section} className={styles.band}>
        <SprigMark size={220} className={styles.sprigLeft} />
        <SprigMark size={160} className={styles.sprigRight} />
        <div className={styles.content}>
          <SectionHeader divider="sprig" id={id} heading={heading} />
          <ul className={styles.cards}>
            {items.map((item, index) => (
              <Reveal
                key={item.title}
                as="li"
                direction="up"
                distance={index % 2 === 0 ? 36 : -36}
                delay={index * 120}
                className={styles.slot}
              >
                <article className={styles.card}>
                  <Heading level={3} className={styles.title}>
                    {item.title}
                  </Heading>
                  <p>{item.text}</p>
                  {item.meta ? <p className={styles.meta}>{item.meta}</p> : null}
                </article>
              </Reveal>
            ))}
          </ul>
          {action ? (
            <div className={styles.action}>
              <Button href={action.href} variant="secondary" arrow>
                {action.label}
              </Button>
            </div>
          ) : null}
        </div>
      </Section>
      <div className={styles.edge} data-tone={below} data-flip="true" aria-hidden="true">
        <WaveBand variant="diagonal" flip />
      </div>
    </>
  );
}
