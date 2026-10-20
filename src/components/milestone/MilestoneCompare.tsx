import { Gem } from "lucide-react";
import type { CSSProperties } from "react";
import { Stagger } from "@/components/motion/Stagger";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { ManifestPicture } from "@/components/ui/ManifestPicture";
import { Section, type SectionVariant } from "@/components/ui/Section";
import styles from "./MilestoneCompare.module.css";

export type CompareThumb = { file: string; alt: string };
export type CompareChip = { label: string };
export type CompareGroup = {
  id: string;
  title: string;
  /** Captions from the gallery; the first three that have a photo are shown as thumbnails */
  chips: CompareChip[];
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
 * Basic and Premium side by side as two tall cards. Each shows three real gallery thumbnails above
 * its caption chips; hovering one of the first three chips lights the matching thumbnail. Only
 * captions that appear in the gallery are used.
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
      <div className={styles.columns}>
        {groups.map((group) => (
          <article
            key={group.id}
            className={`card-surface ${styles.card}`}
            data-group={group.id}
            data-featured={group.featured ? "true" : "false"}
          >
            {group.featured ? (
              <span className={styles.ribbon} aria-hidden="true">
                <Gem size={18} />
              </span>
            ) : null}
            <div className={styles.thumbs}>
              {group.thumbs.slice(0, 3).map((thumb, index) => (
                <div key={thumb.file} className={styles.thumb} data-thumb={index}>
                  <ManifestPicture
                    name={thumb.file}
                    alt={thumb.alt}
                    sizes="(min-width: 64rem) 12vw, 28vw"
                  />
                </div>
              ))}
            </div>
            <Heading level={3}>{group.title}</Heading>
            <Stagger as="ul" itemAs="li" step={60} direction="scale" className={styles.chips}>
              {group.chips.map((chip, index) => (
                <span
                  key={chip.label}
                  className={styles.chip}
                  data-thumb={index < 3 ? index : undefined}
                  style={{ "--i": index } as CSSProperties}
                >
                  {chip.label}
                </span>
              ))}
            </Stagger>
            <div className={styles.action}>
              <Button href={group.href} variant="secondary">
                {group.buttonLabel}
              </Button>
            </div>
          </article>
        ))}
      </div>
      {footnote ? <p className={styles.footnote}>{footnote}</p> : null}
    </Section>
  );
}
