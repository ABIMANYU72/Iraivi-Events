import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { ManifestPicture } from "@/components/ui/ManifestPicture";
import { KolamPattern } from "@/components/ui/ornaments/KolamPattern";
import { TempleBorder } from "@/components/ui/ornaments/TempleBorder";
import styles from "./MilestoneHero.module.css";

type MilestoneHeroProps = {
  eyebrow: string;
  title: string;
  subline: string;
  call: { label: string; href: string };
  whatsapp: { label: string; href: string };
  enquiry: { label: string; href: string };
  /** Shown when the Google rating flag is on */
  ratingText?: string;
  /** Three short reassurance lines under the buttons */
  reassurance?: string[];
  image: { file: string; alt: string };
};

export function MilestoneHero({
  eyebrow,
  title,
  subline,
  call,
  whatsapp,
  enquiry,
  ratingText,
  reassurance = [],
  image,
}: MilestoneHeroProps) {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <TempleBorder />
      <KolamPattern />
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <Heading level={1} id="hero-title">
            {title}
          </Heading>
          <p className={styles.subline}>{subline}</p>
          <div className={styles.actions}>
            <Button href={call.href} variant="primary">
              {call.label}
            </Button>
            <Button href={whatsapp.href} variant="whatsapp">
              {whatsapp.label}
            </Button>
            <Button href={enquiry.href} variant="secondary">
              {enquiry.label}
            </Button>
          </div>
          {ratingText ? <p className={styles.rating}>{ratingText}</p> : null}
          {reassurance.length > 0 ? (
            <ul className={styles.reassurance}>
              {reassurance.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          ) : null}
        </div>
        <div className={`image-frame ${styles.media}`}>
          <ManifestPicture
            name={image.file}
            alt={image.alt}
            priority
            sizes="(min-width: 64rem) 45vw, 100vw"
          />
        </div>
      </div>
    </section>
  );
}
