import Image from "next/image";
import type { MediaImage as MediaImageData } from "@/lib/media/manifest";

type MediaImageProps = {
  image: MediaImageData;
  alt: string;
  sizes: string;
  /** Eager, with high fetch priority (the first picture on a page) */
  priority?: boolean;
  /** Eager, at normal priority (the rest of the first row) */
  eager?: boolean;
  /** next/image quality (60 or 75); thumbnails use 60 */
  quality?: 60 | 75;
  /** Fill a box that has its own size and ratio; otherwise the image's own ratio is used */
  fill?: boolean;
  className?: string;
};

/**
 * next/image for a picture from the media manifest: its own size, a blur preview when there is
 * one, and no optimiser for the SVG placeholders of the dev fixtures.
 */
export function MediaImage({
  image,
  alt,
  sizes,
  priority = false,
  eager = false,
  quality,
  fill = false,
  className,
}: MediaImageProps) {
  const loadProps = priority
    ? { fetchPriority: "high" as const, loading: "eager" as const }
    : { loading: eager ? ("eager" as const) : ("lazy" as const) };
  const blurProps = image.blur ? { placeholder: "blur" as const, blurDataURL: image.blur } : {};
  const unoptimized = image.src.endsWith(".svg");
  return fill ? (
    <Image
      src={image.src}
      alt={alt}
      sizes={sizes}
      className={className}
      unoptimized={unoptimized}
      quality={quality}
      {...loadProps}
      {...blurProps}
      fill
    />
  ) : (
    <Image
      src={image.src}
      alt={alt}
      sizes={sizes}
      className={className}
      unoptimized={unoptimized}
      quality={quality}
      {...loadProps}
      {...blurProps}
      width={image.width}
      height={image.height}
    />
  );
}
