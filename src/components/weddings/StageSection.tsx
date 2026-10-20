import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { Stagger } from "@/components/motion/Stagger";
import { Heading } from "@/components/ui/Heading";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { ArchFrame } from "@/components/ui/ornaments/ArchFrame";
import { Section, type SectionVariant } from "@/components/ui/Section";
import type { MediaSlot as MediaSlotData } from "@/content/media";
import { StageArt } from "./WeddingStageCards";
import styles from "./StageSection.module.css";

type StageSectionProps = {
  /** Anchor id of the stage: engagement, wedding or reception */
  id: string;
  title: string;
  description: string;
  arrangeHeading: string;
  chips: string[];
  /** The Plan this button, which fills in the enquiry form */
  action: ReactNode;
  media: MediaSlotData;
  /** Picture on the right instead of the left */
  flip?: boolean;
  variant?: SectionVariant;
};

/**
 * One stage of the celebration as a full-width section: a rose-gold arch with the stage's drawing
 * (rings, mandapam or lamp), the stage name large, and the things we arrange as chips that pop in.
 * The drawing drifts at its own pace on desktop. Sections alternate which side the picture is on.
 */
export function StageSection({
  id,
  title,
  description,
  arrangeHeading,
  chips,
  action,
  media,
  flip = false,
  variant = "sandal",
}: StageSectionProps) {
  return (
    <Section
      id={id}
      variant={variant}
      labelledBy={`${id}-heading`}
      dataSection="z3.services.stages"
    >
      <div className={styles.stage} data-flip={flip}>
        <Parallax speed={flip ? 0.25 : -0.25} className={styles.media}>
          <ArchFrame aspectRatio="4 / 5" variant="window">
            {media.src ? (
              <MediaSlot
                slot={media}
                shape="arch"
                aspectRatio="4 / 5"
                sizes="(min-width: 48rem) 30vw, 80vw"
              />
            ) : (
              <div className={styles.art} role="img" aria-label={media.alt}>
                <StageArt id={id} />
              </div>
            )}
          </ArchFrame>
        </Parallax>
        <Reveal direction={flip ? "left" : "right"} distance={32}>
          <Heading level={2} id={`${id}-heading`} className={styles.name}>
            {title}
          </Heading>
          <p className={styles.description}>{description}</p>
          <Heading level={3} size={3}>
            {arrangeHeading}
          </Heading>
          <Stagger as="ul" itemAs="li" step={80} direction="scale" className={styles.chips}>
            {chips.map((chip) => (
              <span key={chip} className={styles.chip}>
                {chip}
              </span>
            ))}
          </Stagger>
          <div className={styles.action}>{action}</div>
        </Reveal>
      </div>
    </Section>
  );
}
