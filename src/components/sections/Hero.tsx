import { Flower2, PhoneCall, UserCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { KolamPattern } from "@/components/ui/ornaments/KolamPattern";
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
          <ul className={styles.highlights}>
            {highlights.map((text, index) => {
              const Icon = HIGHLIGHT_ICONS[index % HIGHLIGHT_ICONS.length] ?? UserCheck;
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
          <MediaSlot
            slot={media}
            aspectRatio="4 / 3"
            priority
            sizes="(min-width: 64rem) 40vw, 0px"
          />
        </div>
      </div>
    </section>
  );
}
