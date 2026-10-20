import { LotusBloom } from "@/components/graphics/LotusBloom";
import { SprigMark } from "@/components/ui/ornaments/SprigMark";
import { Button } from "@/components/ui/Button";
import styles from "./WorksEmpty.module.css";

type WorksEmptyProps = {
  /** Section ID from docs/Content.md, for example "z1.works.empty" */
  section: string;
  text: string;
  /** Zone 3 shows a sprig instead of the opening lotus */
  ornament?: "lotus" | "sprig";
  actions: Array<{ label: string; href: string; variant: "primary" | "whatsapp" }>;
};

/** Friendly card shown when no case studies are visible: a slowly opening lotus and two ways to get in touch. */
export function WorksEmpty({ section, text, actions, ornament = "lotus" }: WorksEmptyProps) {
  return (
    <div className={`card-surface ${styles.card}`} data-section={section}>
      {ornament === "sprig" ? <SprigMark size={72} /> : <LotusBloom petals={8} size={120} />}
      <p className={styles.text}>{text}</p>
      <div className={styles.actions}>
        {actions.map((action) => (
          <Button key={action.href} href={action.href} variant={action.variant}>
            {action.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
