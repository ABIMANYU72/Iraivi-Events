import Link from "next/link";
import { site } from "@/config/site";
import { CoinMark } from "./CoinMark";
import { LotusMark } from "./ornaments/LotusMark";
import styles from "./Logo.module.css";

type LogoProps = { tone?: "default" | "light"; asLink?: boolean; coin?: boolean };

export function Logo({ tone = "default", asLink = true, coin = false }: LogoProps) {
  const content = (
    <>
      {coin ? <CoinMark /> : <LotusMark size={30} className={styles.mark} />}
      <span className={styles.word}>{site.name}</span>
    </>
  );
  const className = `${styles.logo} ${tone === "light" ? styles.light : ""}`;
  return asLink ? (
    <Link href="/" className={className} aria-label={`${site.name} home`}>
      {content}
    </Link>
  ) : (
    <span className={className}>{content}</span>
  );
}
