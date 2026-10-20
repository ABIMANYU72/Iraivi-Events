import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { ManifestPicture } from "@/components/ui/ManifestPicture";
import { Section, type SectionVariant } from "@/components/ui/Section";
import styles from "./GalleryCards.module.css";

export type CollageThumb = { file: string; alt: string; caption: string };
export type GalleryCard = {
  id: string;
  title: string;
  text: string;
  linkLabel: string;
  href: string;
  /** Three real photos of that service level */
  thumbs: CollageThumb[];
};

type GalleryCardsProps = {
  /** Section ID from docs/Content.md, for example "z2.services.gallery-cards" */
  section: string;
  id: string;
  heading: string;
  text: string;
  cards: GalleryCard[];
  variant?: SectionVariant;
};

/**
 * Two big photo-led cards, Basic and Premium. Each has a collage of three real photos stacked with
 * a slight turn; on hover the photos fan out and their gallery captions appear.
 */
export function GalleryCards({
  section,
  id,
  heading,
  text,
  cards,
  variant = "ivory",
}: GalleryCardsProps) {
  return (
    <Section variant={variant} labelledBy={id} dataSection={section}>
      <SectionHeader id={id} heading={heading} subheading={text} ornament />
      <ul className={styles.cards}>
        {cards.map((card, index) => (
          <Reveal
            key={card.id}
            as="li"
            direction={index === 0 ? "left" : "right"}
            distance={36}
            className={styles.item}
          >
            <article className={`card-surface ${styles.card}`}>
              <div className={styles.collage}>
                {card.thumbs.map((thumb, position) => (
                  <figure key={thumb.file} className={styles.shot} data-position={position}>
                    <ManifestPicture
                      name={thumb.file}
                      alt={thumb.alt}
                      sizes="(min-width: 48rem) 20vw, 40vw"
                      className={styles.photo}
                    />
                    <figcaption className={styles.caption}>{thumb.caption}</figcaption>
                  </figure>
                ))}
              </div>
              <Heading level={3} size={3}>
                {card.title}
              </Heading>
              <p>{card.text}</p>
              <div className={styles.action}>
                <Button href={card.href} variant="secondary" arrow>
                  {card.linkLabel}
                </Button>
              </div>
            </article>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
