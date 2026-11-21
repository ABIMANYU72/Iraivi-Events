import { LotusLine } from "@/components/graphics/LotusLine";
import { Reveal } from "@/components/motion/Reveal";
import { MediaImage } from "@/components/gallery/MediaImage";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { GalleryCarousel, type CarouselLabels } from "@/components/gallery/GalleryCarousel";
import styles from "./CelebrationStory.module.css";

type CelebrationStoryProps = {
  index: number;
  id: string;
  label: string;
  couple: string;
  coupleAlt: string;
  coupleImage: { src: string; width: number; height: number };
  summary: string;
  beats: Array<{ title: string; text: string }>;
  slides: Array<{ src: string; width: number; height: number; alt: string }>;
  carouselLabels: CarouselLabels;
  carouselTitle: string;
  testimonial?: { label: string; href: string };
  /** "weddings" paints the card in rose gold and deep teal instead of gold and maroon */
  palette?: "milestone" | "weddings";
};

/**
 * One celebration as a single card. On the left the couple's own photo in an arch with their names
 * on a plate; on the right the title, the four beats of the story and the link to their testimonial; below them both, a smaller
 * one-second slideshow of the day's photos.
 */
export function CelebrationStory({
  index,
  id,
  label,
  couple,
  coupleAlt,
  coupleImage,
  summary,
  beats,
  slides,
  carouselLabels,
  carouselTitle,
  testimonial,
  palette = "milestone",
}: CelebrationStoryProps) {
  const number = String(index + 1).padStart(2, "0");
  // Cards alternate between an ivory and a deep maroon look
  const dark = index % 2 === 1;
  return (
    <Reveal direction="up" distance={28}>
      <article
        className={`${styles.card} ${dark ? "theme-on-primary" : ""}`}
        data-tone={dark ? "maroon" : "ivory"}
        data-palette={palette}
        aria-labelledby={`${id}-title`}
        id={id}
      >
        <LotusLine className={styles.watermark} />
        <div className={styles.couple}>
          <span className={styles.numeral} aria-hidden="true">
            {number}
          </span>
          <div className={styles.arch}>
            <MediaImage
              image={coupleImage}
              alt={`${label}: ${coupleAlt}`}
              fill
              sizes="(min-width: 64rem) 340px, 70vw"
              className={styles.portrait}
            />
          </div>
          <p className={styles.plate}>{couple}</p>
        </div>
        <div className={styles.body}>
          <header className={styles.head}>
            <p className={styles.eyebrow}>{label}</p>
            <Heading level={2} id={`${id}-title`}>
              {couple}
            </Heading>
            <p className={styles.summary}>{summary}</p>
          </header>
          <ol className={styles.beats}>
            {beats.map((beat) => (
              <li key={beat.title} className={styles.beat}>
                <h3 className={styles.beatTitle}>{beat.title}</h3>
                <p className={styles.beatText}>{beat.text}</p>
              </li>
            ))}
          </ol>
          {testimonial ? (
            <div className={styles.cta}>
              <Button href={testimonial.href} variant="secondary">
                {testimonial.label}
              </Button>
            </div>
          ) : null}
        </div>
        <div className={styles.show}>
          <GalleryCarousel
            title={carouselTitle}
            frame="scallop"
            fallback="lotus"
            captionless
            labels={carouselLabels}
            priority={index === 0}
            slides={slides.map((slide) => ({
              kind: "photo" as const,
              key: slide.src,
              image: { src: slide.src, width: slide.width, height: slide.height },
              alt: slide.alt,
              caption: slide.alt,
              sample: false,
            }))}
          />
        </div>
      </article>
    </Reveal>
  );
}
