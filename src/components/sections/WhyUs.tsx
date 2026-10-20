import { Armchair, Flower2, MessagesSquare, UserCheck, type LucideIcon } from "lucide-react";
import { IconBadge } from "@/components/graphics/IconBadge";
import { KolamTile } from "@/components/graphics/KolamTile";
import { SunburstMandala } from "@/components/graphics/SunburstMandala";
import { WaveBand } from "@/components/ui/ornaments/WaveBand";
import { Stagger } from "@/components/motion/Stagger";
import { Heading } from "@/components/ui/Heading";
import { Section, type SectionVariant } from "@/components/ui/Section";
import { SectionHeader } from "./SectionHeader";
import styles from "./WhyUs.module.css";

export type WhyUsIcon = "user" | "tradition" | "comfort" | "clarity";

const ICONS: Record<WhyUsIcon, LucideIcon> = {
  user: UserCheck,
  tradition: Flower2,
  comfort: Armchair,
  clarity: MessagesSquare,
};

export type WhyUsItem = { icon: WhyUsIcon; title: string; text: string };

type WhyUsProps = {
  id?: string;
  heading: string;
  items: WhyUsItem[];
  subheading?: string;
  ornament?: boolean;
  divider?: "ornament" | "sprig";
  variant?: SectionVariant;
  /**
   * "medallion" (Zone 2): three overlapping round gold-ringed medallions with a slow sunburst behind
   * them, a scalloped edge above, and the text in columns below.
   * "arch": a two by two grid of cards with arch-shaped icon badges on a kolam pattern (Zone 1) */
  layout?: "row" | "arch" | "medallion";
  /** Section ID from docs/Content.md */
  section?: string;
};

export function WhyUs({
  id = "why-us-heading",
  heading,
  items,
  subheading,
  ornament,
  divider,
  variant = "sandal",
  layout = "row",
  section,
}: WhyUsProps) {
  if (items.length === 0) return null;
  const header = (
    <SectionHeader
      divider={divider}
      id={id}
      heading={heading}
      subheading={subheading}
      ornament={ornament}
    />
  );

  if (layout === "medallion") {
    return (
      <>
        <div className={styles.medWave} data-variant={variant} aria-hidden="true">
          <WaveBand variant="scalloped" />
        </div>
        <Section
          variant={variant}
          labelledBy={id}
          dataSection={section}
          className={styles.medSection}
        >
          <SunburstMandala opacity={0.09} className={styles.mandala} />
          <div className={styles.medContent}>
            {header}
            <Stagger direction="scale" step={140} className={styles.discs}>
              {items.map((item) => {
                const Icon = ICONS[item.icon];
                return (
                  <span key={item.title} className={styles.disc} aria-hidden="true">
                    <Icon size={44} strokeWidth={1.5} />
                  </span>
                );
              })}
            </Stagger>
            <ul className={styles.medGrid}>
              {items.map((item) => (
                <li key={item.title} className={styles.medItem}>
                  <Heading level={3}>{item.title}</Heading>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      </>
    );
  }

  if (layout === "arch") {
    return (
      <Section variant={variant} labelledBy={id} dataSection={section}>
        <KolamTile opacity={0.06} />
        <div className={styles.archWrap}>
          {header}
          <Stagger as="ul" itemAs="li" step={90} className={styles.archGrid}>
            {items.map((item) => (
              <div key={item.title} className={`card-surface ${styles.archItem}`}>
                <span className={`card-icon ${styles.archBadge}`}>
                  <IconBadge icon={ICONS[item.icon]} shape="arch" size={56} />
                </span>
                <div>
                  <Heading level={3}>{item.title}</Heading>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </Stagger>
        </div>
      </Section>
    );
  }

  return (
    <Section variant={variant} labelledBy={id} dataSection={section}>
      {header}
      <ul className={styles.grid}>
        {items.map((item) => {
          const Icon = ICONS[item.icon];
          return (
            <li key={item.title} className={`card-surface ${styles.item}`}>
              <Icon aria-hidden="true" size={28} className={`card-icon ${styles.icon}`} />
              <Heading level={3}>{item.title}</Heading>
              <p>{item.text}</p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
