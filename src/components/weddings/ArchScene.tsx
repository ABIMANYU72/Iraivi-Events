import { SceneCelebrationTable } from "@/components/graphics/SceneCelebrationTable";
import { SceneFamilyBlessing } from "@/components/graphics/SceneFamilyBlessing";
import { SceneMandapam } from "@/components/graphics/SceneMandapam";
import { ArchFrame } from "@/components/ui/ornaments/ArchFrame";
import styles from "./ArchScene.module.css";

type ArchSceneProps = {
  scene: "mandapam" | "table" | "family";
  /** Width / height of the arch (default "4 / 5") */
  aspectRatio?: string;
  className?: string;
};

/** A decorative rose-gold arch holding one of the illustration scenes, cropped to fit. */
export function ArchScene({ scene, aspectRatio = "4 / 5", className }: ArchSceneProps) {
  return (
    <div className={`${styles.wrap} ${className ?? ""}`} aria-hidden="true">
      <ArchFrame aspectRatio={aspectRatio}>
        <div className={styles.fill}>
          {scene === "mandapam" ? <SceneMandapam className={styles.svg} /> : null}
          {scene === "table" ? <SceneCelebrationTable className={styles.svg} /> : null}
          {scene === "family" ? <SceneFamilyBlessing className={styles.svg} /> : null}
        </div>
      </ArchFrame>
    </div>
  );
}
