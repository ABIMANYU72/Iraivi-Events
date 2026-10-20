import { Flower2, PhoneCall, UserCheck } from "lucide-react";
import type { CSSProperties } from "react";
import { GradientMesh } from "@/components/graphics/GradientMesh";
import { KolamTile } from "@/components/graphics/KolamTile";
import { LotusLine } from "@/components/graphics/LotusLine";
import { SceneFamilyBlessing } from "@/components/graphics/SceneFamilyBlessing";
import { Parallax } from "@/components/motion/Parallax";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Button } from "@/components/ui/Button";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { TempleBorder } from "@/components/ui/ornaments/TempleBorder";
import type { MediaSlot as MediaSlotData } from "@/content/media";
import styles from "./Hero.module.css";

type HeroProps = {
  eyebrow: string;
  title: string;
  subline: string;
  call: { label: string; href: string };
  whatsapp: { label: string; href: string };
  enquiry: { label: string; href: string };
  highlights: string[];
  media: MediaSlotData;
};

const HIGHLIGHT_ICONS = [UserCheck, Flower2, PhoneCall];

/**
 * Home hero: text on the left, a family-blessing illustration on the right inside a large arch
 * (or a real photo, once `media.src` is set). The illustration's three depth layers and the
 * backdrop lotus move at different speeds on desktop with a mouse.
 */
export function Hero({
  eyebrow,
  title,
  subline,
  call,
  whatsapp,
  enquiry,
  highlights,
  media,
}: HeroProps) {
  return (
    <section className={styles.hero} aria-labelledby="hero-title" data-section="z1.home.hero">
      <GradientMesh tone="maroon" />
      <Parallax speed={-0.3} className={styles.lotusLayer}>
        <LotusLine className={styles.lotus} />
      </Parallax>
      <div className={styles.kolam} aria-hidden="true">
        <KolamTile opacity={0.12} />
      </div>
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
          </div>
          <ul className={styles.highlights}>
            {highlights.map((text, index) => {
              const Icon = HIGHLIGHT_ICONS[index % HIGHLIGHT_ICONS.length] ?? UserCheck;
              return (
                <li key={text} style={{ "--i": index } as CSSProperties}>
                  <Icon aria-hidden="true" size={20} className={styles.icon} />
                  <span>{text}</span>
                </li>
              );
            })}
          </ul>
        </div>
        <div className={styles.art}>
          {media.src ? (
            <div className={styles.arch}>
              <MediaSlot
                slot={media}
                aspectRatio="5 / 6"
                priority
                sizes="(min-width: 64rem) 40vw, 80vw"
              />
            </div>
          ) : (
            <div className={styles.arch} role="img" aria-label={media.alt}>
              <Parallax speed={-0.35} className={styles.layer}>
                <SceneFamilyBlessing layer="back" className={styles.scene} />
              </Parallax>
              <Parallax speed={0.25} className={styles.layer}>
                <SceneFamilyBlessing layer="mid" className={styles.scene} />
              </Parallax>
              <Parallax speed={0.6} className={styles.layer}>
                <SceneFamilyBlessing layer="front" className={styles.scene} />
              </Parallax>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
