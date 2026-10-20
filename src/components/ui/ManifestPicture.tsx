import Image from "next/image";
import { getManifestImage } from "@/lib/milestoneImages";
import { KolamPattern } from "./ornaments/KolamPattern";
import { LotusMark } from "./ornaments/LotusMark";
import styles from "./ManifestPicture.module.css";

type ManifestPictureProps = {
  /** Key in image-manifest.json, for example "cover.webp" */
  name: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  /** Fallback aspect ratio when the image is missing, for example "4 / 3" */
  fallbackRatio?: string;
  className?: string;
  /** Decorative images pass an empty alt; the fallback is then hidden from assistive tech too */
  decorative?: boolean;
};

/** next/image using the manifest dimensions, or an ornamental block if the file is missing. */
export function ManifestPicture({
  name,
  alt,
  priority,
  sizes = "100vw",
  fallbackRatio = "4 / 3",
  className,
  decorative,
}: ManifestPictureProps) {
  const image = getManifestImage(name);
  if (image) {
    return (
      <Image
        src={image.src}
        width={image.width}
        height={image.height}
        alt={decorative ? "" : alt}
        priority={priority}
        loading={priority ? undefined : "lazy"}
        sizes={sizes}
        className={`${styles.image} ${className ?? ""}`}
      />
    );
  }
  return (
    <div
      className={`${styles.fallback} ${className ?? ""}`}
      style={{ aspectRatio: fallbackRatio }}
      {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": alt })}
    >
      <KolamPattern />
      <LotusMark size={48} className={styles.lotus} />
    </div>
  );
}
