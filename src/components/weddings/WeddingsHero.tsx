import { Palette, PhoneCall, UserCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { SprigDivider } from "@/components/ui/ornaments/SprigDivider";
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

/** Text on the left, arch-framed image on the right (below the text on mobile). */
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
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <SprigDivider className={styles.sprig} />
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
          <ul className={styles.highlights}>
            {highlights.map((text, index) => {
              const Icon = ICONS[index % ICONS.length] ?? UserCheck;
              return (
                <li key={text}>
                  <Icon aria-hidden="true" size={20} className={styles.icon} />
                  <span>{text}</span>
                </li>
              );
            })}
          </ul>
        </div>
        <div className={styles.media}>
          {/* priority only matters when a real photo exists; the fallback has no image */}
          <MediaSlot
            slot={media}
            shape="arch"
            aspectRatio="3 / 4"
            priority={Boolean(media.src)}
            sizes="(min-width: 64rem) 35vw, 80vw"
          />
        </div>
      </div>
    </section>
  );
}
