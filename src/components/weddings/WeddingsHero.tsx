import { Palette, PhoneCall, UserCheck } from "lucide-react";
import type { CSSProperties } from "react";
import { ChampagneGlowBlob } from "@/components/graphics/ChampagneGlowBlob";
import { ConfettiDots } from "@/components/graphics/ConfettiDots";
import { LeafSprigCorner } from "@/components/graphics/LeafSprigCorner";
import { RingsInterlock } from "@/components/graphics/RingsInterlock";
import { SceneMandapam } from "@/components/graphics/SceneMandapam";
import { Parallax } from "@/components/motion/Parallax";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Button } from "@/components/ui/Button";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { ArchFrame } from "@/components/ui/ornaments/ArchFrame";
import { SprigDivider } from "@/components/ui/ornaments/SprigDivider";
import { SprigMark } from "@/components/ui/ornaments/SprigMark";
import type { MediaSlot as MediaSlotData } from "@/content/media";
import styles from "./WeddingsHero.module.css";

type WeddingsHeroProps = {
  eyebrow: string;
  title: string;
  subline: string;
  call: { label: string; href: string };
  whatsapp: { label: string; href: string };
  enquiry: { label: string; href: string };
  highlights: string[];
  media: MediaSlotData;
};

const ICONS = [UserCheck, Palette, PhoneCall];

/**
 * Zone 3 home hero: the words on the left and, on the right, a tall arched window holding the
 * mandapam illustration (or a real photo, once `media.src` is set) with two smaller rounded frames
 * floating over its edge: interlocking rings and a flower sprig. The frames drift at different
 * speeds on desktop. Soft rose-gold light, scattered dots and a corner sprig sit behind.
 */
export function WeddingsHero({
  eyebrow,
  title,
  subline,
  call,
  whatsapp,
  enquiry,
  highlights,
  media,
}: WeddingsHeroProps) {
  return (
    <section className={styles.hero} aria-labelledby="hero-title" data-section="z3.home.hero">
      <ChampagneGlowBlob anchor="top-right" />
      <ConfettiDots />
      <LeafSprigCorner corner="top-left" size={150} className={styles.corner} />
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <SprigDivider className={styles.sprig} />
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
              const Icon = ICONS[index % ICONS.length] ?? UserCheck;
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
          <Parallax speed={-0.2} className={styles.main}>
            {media.src ? (
              <MediaSlot
                slot={media}
                shape="arch"
                aspectRatio="3 / 4"
                priority
                sizes="(min-width: 64rem) 35vw, 80vw"
              />
            ) : (
              <ArchFrame aspectRatio="3 / 4" variant="window">
                <div className={styles.scene} role="img" aria-label={media.alt}>
                  <SceneMandapam className={styles.sceneSvg} />
                </div>
              </ArchFrame>
            )}
          </Parallax>
          <Parallax speed={0.5} className={styles.ring}>
            <div className={styles.float} aria-hidden="true">
              <RingsInterlock size={92} />
            </div>
          </Parallax>
          <Parallax speed={0.3} className={styles.flower}>
            <div className={styles.float} aria-hidden="true">
              <SprigMark size={64} />
            </div>
          </Parallax>
        </div>
      </div>
    </section>
  );
}
