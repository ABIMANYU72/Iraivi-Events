import { Gem } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { Section, type SectionVariant } from "@/components/ui/Section";
import { PhotoReel } from "./PhotoReel";
import styles from "./MilestoneCompare.module.css";

export type CompareThumb = { file: string; alt: string };
export type CompareGroup = {
  id: string;
  title: string;
  /** Real gallery photos of this level; up to nine drift past in the card */
  thumbs: CompareThumb[];
  buttonLabel: string;
  href: string;
  /** The Premium column gets a gold border and a small gem ribbon */
  featured?: boolean;
};

type MilestoneCompareProps = {
  /** Section ID from docs/Content.md, for example "z2.home.compare" */
  section: string;
  id: string;
  heading: string;
  groups: CompareGroup[];
  footnote?: string;
  variant?: SectionVariant;
};

/**
 * Basic and Premium side by side as two tall cards. Each is a window of real gallery photos drifting
 * slowly past, then its title and one button: the photos do the talking, so there is no list of
 * words. Only photos that are in the gallery are used.
 */
export function MilestoneCompare({
  section,
  id,
  heading,
  groups,
  footnote,
  variant = "sandal",
}: MilestoneCompareProps) {
  return (
    <Section variant={variant} labelledBy={id} dataSection={section}>
      <SectionHeader id={id} heading={heading} ornament />
      <ul className={styles.columns}>
        {groups.map((group, index) => (
          <Reveal
            key={group.id}
            as="li"
            direction={index === 0 ? "left" : "right"}
            distance={36}
            className={styles.item}
          >
            <article
              className={`card-surface ${styles.card}`}
              data-group={group.id}
              data-featured={group.featured ? "true" : "false"}
            >
              {group.featured ? (
                <span className={styles.ribbon} aria-hidden="true">
                  <Gem size={18} />
                </span>
              ) : null}
              <PhotoReel photos={group.thumbs} />
              <Heading level={3}>{group.title}</Heading>
              <div className={styles.action}>
                <Button href={group.href} variant="secondary" arrow>
                  {group.buttonLabel}
                </Button>
              </div>
            </article>
          </Reveal>
        ))}
      </ul>
      {footnote ? <p className={styles.footnote}>{footnote}</p> : null}
    </Section>
  );
}
