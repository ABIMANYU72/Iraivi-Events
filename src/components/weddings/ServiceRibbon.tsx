import { IconBadge } from "@/components/graphics/IconBadge";
import { Reveal } from "@/components/motion/Reveal";
import { ICONS, type ServiceItem } from "@/components/sections/ServiceGrid";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Heading } from "@/components/ui/Heading";
import { Section, type SectionVariant } from "@/components/ui/Section";
import styles from "./ServiceRibbon.module.css";

type ServiceRibbonProps = {
  section: string;
  id?: string;
  heading: string;
  subheading?: string;
  items: ServiceItem[];
  variant?: SectionVariant;
};

/**
 * Zone 3's services as two columns of numbered rows divided by rose-gold dashes: a number, an arch
 * badge, the title and one line of text. The left column slides in from the left and the right
 * from the right. (Zone 1 shows the same kind of list as a bento of cards.)
 */
export function ServiceRibbon({
  section,
  id = "services-ribbon-heading",
  heading,
  subheading,
  items,
  variant = "sandal",
}: ServiceRibbonProps) {
  if (items.length === 0) return null;
  return (
    <Section variant={variant} labelledBy={id} dataSection={section}>
      <SectionHeader id={id} heading={heading} subheading={subheading} divider="sprig" />
      <ol className={styles.list}>
        {items.map((item, index) => (
          <Reveal
            key={item.title}
            as="li"
            direction={index % 2 === 0 ? "left" : "right"}
            distance={36}
            delay={Math.floor(index / 2) * 90}
            className={styles.row}
          >
            <span className={styles.number} aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <IconBadge icon={ICONS[item.icon]} shape="arch" size={44} tone="solid" />
            <div className={styles.copy}>
              <Heading level={3} size={3}>
                {item.title}
              </Heading>
              <p>{item.text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
