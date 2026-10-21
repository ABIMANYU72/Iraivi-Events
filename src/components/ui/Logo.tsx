import Link from "next/link";
import { site } from "@/config/site";
import { CoinMark } from "./CoinMark";
import { LotusMark } from "./ornaments/LotusMark";
import { ZoneLogoMark, type ZoneLogo } from "./ZoneLogoMark";
import styles from "./Logo.module.css";

type LogoProps = {
  tone?: "default" | "light";
  asLink?: boolean;
  coin?: boolean;
  /** A zone's own static round logo; it replaces the lotus and the link goes to the zone home */
  zoneLogo?: ZoneLogo;
  /** "footer" is the large brand-column version: bigger mark and a wordmark 1.5 times the size */
  size?: "bar" | "footer";
};

export function Logo({
  tone = "default",
  asLink = true,
  coin = false,
  zoneLogo,
  size = "bar",
}: LogoProps) {
  const footer = size === "footer";
  const mark = zoneLogo ? (
    <ZoneLogoMark logo={zoneLogo} size={size} />
  ) : coin ? (
    <CoinMark size={size} pauseOnInteract={footer} />
  ) : (
    <LotusMark size={30} className={styles.mark} />
  );
  const content = (
    <>
      {mark}
      <span
        className={`${styles.word} ${zoneLogo ? styles.zoneWord : ""} ${footer ? styles.footerWord : ""}`}
      >
        {site.name}
      </span>
    </>
  );
  const className = `${styles.logo} ${tone === "light" ? styles.light : ""} ${footer ? styles.footerLogo : ""}`;
  return asLink ? (
    <Link
      href={zoneLogo?.href ?? "/"}
      className={className}
      aria-label={zoneLogo?.label ?? `${site.name} home`}
    >
      {content}
    </Link>
  ) : (
    <span className={className}>{content}</span>
  );
}
