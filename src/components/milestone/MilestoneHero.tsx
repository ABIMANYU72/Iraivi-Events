import type { CSSProperties } from "react";
import { DiyaGlow } from "@/components/graphics/DiyaGlow";
import { GopuramSkyline } from "@/components/graphics/GopuramSkyline";
import { MarigoldPetals } from "@/components/graphics/MarigoldPetals";
import { SunburstMandala } from "@/components/graphics/SunburstMandala";
import { Parallax } from "@/components/motion/Parallax";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Button } from "@/components/ui/Button";
import { ManifestPicture } from "@/components/ui/ManifestPicture";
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
  /** Three short reassurance lines under the buttons, shown as chips */
  reassurance?: string[];
  image: { file: string; alt: string };
};

/**
 * Zone 2 home hero. On wide screens the ceremony photo sits in an arched window on the right; on
 * phones it fills the whole hero under a maroon wash. A slow sunburst, drifting marigold petals and
 * a three-layer temple skyline sit behind and around the content, and a diya glows beside the
 * buttons. The heading settles into place (it never fades, so the largest paint is not delayed).
 */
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
    <section className={styles.hero} aria-labelledby="hero-title" data-section="z2.home.hero">
      <SunburstMandala opacity={0.06} className={styles.mandala} />
      <MarigoldPetals />
      <TempleBorder />
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <SplitHeading level={1} id="hero-title" animateOnLoad>
            {title}
          </SplitHeading>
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
            <DiyaGlow size={48} className={styles.diya} />
          </div>
          {ratingText ? <p className={styles.rating}>{ratingText}</p> : null}
          {reassurance.length > 0 ? (
            <ul className={styles.reassurance}>
              {reassurance.map((line, index) => (
                <li key={line} style={{ "--i": index } as CSSProperties}>
                  {line}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <div className={styles.art}>
          <div className={styles.arch}>
            <ManifestPicture
              name={image.file}
              alt={image.alt}
              priority
              sizes="(min-width: 64rem) 45vw, 100vw"
              className={styles.photo}
            />
          </div>
        </div>
      </div>
      <div className={styles.skyline} aria-hidden="true">
        <Parallax speed={-0.3} className={styles.skylineLayer}>
          <GopuramSkyline layer={1} className={styles.tower} />
        </Parallax>
        <Parallax speed={0.15} className={styles.skylineLayer}>
          <GopuramSkyline layer={2} className={styles.tower} />
        </Parallax>
        <Parallax speed={0.4} className={styles.skylineLayer}>
          <GopuramSkyline layer={3} className={styles.tower} />
        </Parallax>
      </div>
    </section>
  );
}
