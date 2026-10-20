import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { OrnamentDivider } from "@/components/ui/ornaments/OrnamentDivider";
import type { SectionVariant } from "@/components/ui/Section";
import styles from "./NoteBand.module.css";

type NoteBandProps = {
  /** Section ID from docs/Content.md, for example "z1.works.process-note" */
  section: string;
  text: string;
  variant?: Extract<SectionVariant, "ivory" | "sandal">;
};

/** A slim band with one line of serif italic between two gold ornament dividers. */
export function NoteBand({ section, text, variant = "ivory" }: NoteBandProps) {
  if (!text) return null;
  return (
    <section className={styles.band} data-variant={variant} data-section={section}>
      <Container narrow>
        <Reveal direction="up" distance={12}>
          <OrnamentDivider />
          <p className={styles.text}>{text}</p>
          <OrnamentDivider />
        </Reveal>
      </Container>
    </section>
  );
}
