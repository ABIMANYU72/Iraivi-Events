import { Flower2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import styles from "./PhraseStrip.module.css";

type PhraseStripProps = {
  /** Section ID from docs/Content.md, for example "z1.home.promise" */
  section: string;
  phrases: string[];
};

/** A slim strip of short phrases separated by small lotus icons. Hides when empty. */
export function PhraseStrip({ section, phrases }: PhraseStripProps) {
  if (phrases.length === 0) return null;
  return (
    <section className={styles.strip} data-section={section}>
      <Container>
        <ul className={styles.list}>
          {phrases.map((phrase, index) => (
            <li key={phrase}>
              {index > 0 ? <Flower2 aria-hidden="true" size={16} className={styles.icon} /> : null}
              <span>{phrase}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
