import Image from "next/image";
import { getManifestImage } from "@/lib/milestoneImages";
import type { MediaImage } from "@/lib/media/manifest";
import { KolamPattern } from "./ornaments/KolamPattern";
import { LotusMark } from "./ornaments/LotusMark";
import styles from "./ManifestPicture.module.css";

type ManifestPictureProps = {
  /** Key in image-manifest.json, for example "cover.webp" (ignored when `image` is given) */
  name?: string;
  /** An image already resolved elsewhere, for example a testimonial photo from the media manifest */
  image?: MediaImage;
  alt: string;
  priority?: boolean;
  sizes?: string;
  /** Fallback aspect ratio when the image is missing, for example "4 / 3" */
  fallbackRatio?: string;
  className?: string;
  /** Decorative images pass an empty alt; the fallback is then hidden from assistive tech too */
  decorative?: boolean;
};

/**
 * next/image using the manifest dimensions, or an ornamental block if the file is missing. The
 * above-the-fold (priority) photo fades in from a blurred preview. Lazy photos keep the sandal
 * background of their frame instead: inlining a preview for every photo adds about 40 KB of HTML
 * and slowed the Zone 2 home page's Lighthouse score.
 */
export function ManifestPicture({
  name,
  image: given,
  alt,
  priority,
  sizes = "100vw",
  fallbackRatio = "4 / 3",
  className,
  decorative,
}: ManifestPictureProps) {
  const image = given ?? (name ? getManifestImage(name) : undefined);
  if (image) {
    return (
      <Image
        src={image.src}
        width={image.width}
        height={image.height}
        alt={decorative ? "" : alt}
        // The photo at the top of the page is the largest paint: ask for it first. Next 16 recommends
        // fetchPriority="high" with eager loading over its older `priority` (preload only) switch.
        {...(priority
          ? { fetchPriority: "high" as const, loading: "eager" as const }
          : { loading: "lazy" as const })}
        sizes={sizes}
        {...(priority && image.blur
          ? { placeholder: "blur" as const, blurDataURL: image.blur }
          : {})}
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
