import type { ReactNode } from "react";
import { ArchPortal } from "@/components/graphics/ArchPortal";
import { CurtainWipe } from "@/components/motion/CurtainWipe";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger } from "@/components/motion/Stagger";
import { Heading } from "@/components/ui/Heading";
import { ManifestPicture } from "@/components/ui/ManifestPicture";
import { LotusMark } from "@/components/ui/ornaments/LotusMark";
import { Section, type SectionVariant } from "@/components/ui/Section";
import styles from "./CeremonyBlock.module.css";

type CeremonyBlockProps = {
  /** Anchor id of the ceremony, for example "sathabhishekam" (the home cards link to it) */
  id: string;
  tag: string;
  title: string;
  text: string;
  coversHeading: string;
  covers: string[];
  customsLine: string;
  /** The "Plan this ceremony" button, which fills in the enquiry form */
  action: ReactNode;
  image?: { file: string; alt: string };
  /** The picture goes on the right when false, on the left when true */
  imageFirst?: boolean;
  variant?: SectionVariant;
};

/** "60th wedding ceremony" gives "60"; used as the large faded numeral behind the title. */
function numeralOf(tag: string): string | undefined {
  return /^\d+/.exec(tag)?.[0];
}

/**
 * One ceremony as a full-width block: a large faded outline numeral behind the title (it slides in
 * from the side), the plan details with lotus bullets that tick in one by one, and a gallery photo
 * in a temple arch that a curtain slides off. The blocks alternate which side the picture is on.
 */
export function CeremonyBlock({
  id,
  tag,
  title,
  text,
  coversHeading,
  covers,
  customsLine,
  action,
  image,
  imageFirst = false,
  variant = "ivory",
}: CeremonyBlockProps) {
  const numeral = numeralOf(tag);
  return (
    <Section
      id={id}
      variant={variant}
      labelledBy={`${id}-heading`}
      dataSection="z2.services.ceremonies"
      className={styles.block}
    >
      <div className={styles.grid} data-image-first={imageFirst}>
        <div className={styles.text}>
          {numeral ? (
            <Reveal
              direction={imageFirst ? "right" : "left"}
              distance={60}
              className={styles.numeralWrap}
            >
              <span className={styles.numeral} aria-hidden="true">
                {numeral}
              </span>
            </Reveal>
          ) : null}
          <p className={styles.tag}>{tag}</p>
          <Heading level={2} id={`${id}-heading`}>
            {title}
          </Heading>
          <p>{text}</p>
          <Heading level={3} size={3}>
            {coversHeading}
          </Heading>
          <Stagger
            as="ul"
            itemAs="li"
            step={120}
            direction="left"
            distance={16}
            className={styles.list}
          >
            {covers.map((item) => (
              <span key={item} className={styles.bullet}>
                <LotusMark size={20} className={styles.lotus} />
                {item}
              </span>
            ))}
          </Stagger>
          <p>{customsLine}</p>
          <div className={styles.action}>{action}</div>
        </div>
        {image ? (
          <div className={styles.art}>
            <ArchPortal aspectRatio="4 / 5">
              <CurtainWipe className={styles.wipe}>
                <ManifestPicture
                  name={image.file}
                  alt={image.alt}
                  sizes="(min-width: 48rem) 36vw, 90vw"
                />
              </CurtainWipe>
            </ArchPortal>
          </div>
        ) : null}
      </div>
    </Section>
  );
}
