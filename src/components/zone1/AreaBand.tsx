import { PinGlow } from "@/components/graphics/PinGlow";
import { MAP_PIN, TamilNaduMap } from "@/components/graphics/TamilNaduMap";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Section, type SectionVariant } from "@/components/ui/Section";
import styles from "./AreaBand.module.css";

type AreaBandProps = {
  /** Section ID from docs/Content.md, for example "z1.about.area" */
  section: string;
  id: string;
  heading: string;
  text: string;
  variant?: SectionVariant;
};

/** Wide band: the "Where we work" text beside a stylised outline of Tamil Nadu with a pulsing pin. */
export function AreaBand({ section, id, heading, text, variant = "ivory" }: AreaBandProps) {
  return (
    <Section variant={variant} labelledBy={id} dataSection={section}>
      <div className={styles.grid}>
        <div className={styles.text}>
          <SectionHeader id={id} heading={heading} align="start" />
          <Reveal>
            <p>{text}</p>
          </Reveal>
        </div>
        <Reveal direction="scale" className={styles.mapWrap}>
          <div className={styles.map}>
            <TamilNaduMap className={styles.outline} />
            <span
              className={styles.anchor}
              style={{ left: `${(MAP_PIN.x / 300) * 100}%`, top: `${(MAP_PIN.y / 364) * 100}%` }}
            >
              <PinGlow />
            </span>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
