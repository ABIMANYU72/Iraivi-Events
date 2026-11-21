import Link from "next/link";
import { MediaImage } from "@/components/gallery/MediaImage";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Section, type SectionVariant } from "@/components/ui/Section";
import styles from "./CelebrationArches.module.css";

export type ArchStory = {
  href: string;
  title: string;
  eventType: string;
  summary: string;
  image: { src: string; width: number; height: number };
  alt: string;
  readLabel: string;
};

type CelebrationArchesProps = {
  section: string;
  id?: string;
  heading: string;
  subheading?: string;
  stories: ArchStory[];
  linkLabel: string;
  href: string;
  variant?: SectionVariant;
};

/**
 * Zone 3's recent celebrations as tall rose-gold arches side by side, each holding the couple's
 * photo. The arches rise one after another as they scroll into view; on hover or focus (wide
 * screens) the photo lifts and the summary slides up. On phones they sit in a swipeable row.
 * (Zone 1 shows its works as a carousel of cards.)
 */
export function CelebrationArches({
  section,
  id = "celebrations-heading",
  heading,
  subheading,
  stories,
  linkLabel,
  href,
  variant = "sandal",
}: CelebrationArchesProps) {
  if (stories.length === 0) return null;
  return (
    <Section variant={variant} labelledBy={id} dataSection={section}>
      <SectionHeader id={id} heading={heading} subheading={subheading} divider="sprig" />
      <ul className={styles.row}>
        {stories.map((story, index) => (
          <Reveal
            key={story.href}
            as="li"
            direction="up"
            distance={48}
            delay={index * 120}
            className={styles.slot}
          >
            <Link
              href={story.href}
              className={styles.arch}
              aria-label={`${story.readLabel}: ${story.title}`}
            >
              <MediaImage
                image={story.image}
                alt={story.alt}
                fill
                sizes="(min-width: 64rem) 22vw, 70vw"
                className={styles.photo}
              />
              <span className={styles.caption}>
                <span className={styles.type}>{story.eventType}</span>
                <span className={styles.title}>{story.title}</span>
                <span className={styles.summary}>{story.summary}</span>
                <span className={styles.read}>{story.readLabel}</span>
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>
      <div className={styles.more}>
        <Button href={href} variant="secondary" arrow>
          {linkLabel}
        </Button>
      </div>
    </Section>
  );
}
