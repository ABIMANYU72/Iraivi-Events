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
};

export function Logo({ tone = "default", asLink = true, coin = false, zoneLogo }: LogoProps) {
  const mark = zoneLogo ? (
    <ZoneLogoMark logo={zoneLogo} />
  ) : coin ? (
    <CoinMark />
  ) : (
    <LotusMark size={30} className={styles.mark} />
  );
  const content = (
    <>
      {mark}
      <span className={`${styles.word} ${zoneLogo ? styles.zoneWord : ""}`}>{site.name}</span>
    </>
  );
  const className = `${styles.logo} ${tone === "light" ? styles.light : ""}`;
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
