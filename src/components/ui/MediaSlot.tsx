import Image from "next/image";
import type { MediaSlot as MediaSlotData } from "@/content/media";
import { KolamPattern } from "./ornaments/KolamPattern";
import { LotusMark } from "./ornaments/LotusMark";
import styles from "./MediaSlot.module.css";

type MediaSlotProps = {
  slot: MediaSlotData;
  /** Width / height, for example "16 / 9" */
  aspectRatio?: string;
  priority?: boolean;
  sizes?: string;
};

/** Renders the photo when src is set, otherwise a tasteful ornamental fallback. */
export function MediaSlot({
  slot,
  aspectRatio = "16 / 9",
  priority,
  sizes = "100vw",
}: MediaSlotProps) {
  if (slot.src) {
    return (
      <div className={styles.frame} style={{ aspectRatio }}>
        <Image
          src={slot.src}
          alt={slot.alt}
          fill
          sizes={sizes}
          priority={priority}
          className={styles.image}
        />
      </div>
    );
  }
  return (
    <div className={styles.fallback} style={{ aspectRatio }} role="img" aria-label={slot.alt}>
      <KolamPattern />
      <LotusMark size={56} className={styles.lotus} />
    </div>
  );
}
