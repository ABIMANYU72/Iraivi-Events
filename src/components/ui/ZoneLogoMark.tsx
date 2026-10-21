import Image from "next/image";
import styles from "./ZoneLogoMark.module.css";

/** A zone's round emblem: the image, its alt text, where it links to and the link's accessible name */
export type ZoneLogo = { src: string; alt: string; href: string; label: string };

type ZoneLogoMarkProps = { logo: Pick<ZoneLogo, "src" | "alt">; size?: "bar" | "menu" };

/** Static round logo with a thin gold rim. In the bar it shrinks with the navbar (transform only). */
export function ZoneLogoMark({ logo, size = "bar" }: ZoneLogoMarkProps) {
  return (
    <span className={`${styles.mark} ${size === "menu" ? styles.menu : styles.bar}`}>
      <Image
        src={logo.src}
        alt={logo.alt}
        width={128}
        height={128}
        sizes="(min-width: 48rem) 56px, 44px"
        priority
        className={styles.image}
      />
    </span>
  );
}
