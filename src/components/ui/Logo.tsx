import Link from "next/link";
import { site } from "@/config/site";
import { LotusMark } from "./ornaments/LotusMark";
import styles from "./Logo.module.css";

type LogoProps = { tone?: "default" | "light"; asLink?: boolean };

export function Logo({ tone = "default", asLink = true }: LogoProps) {
  const content = (
    <>
      <LotusMark size={30} className={styles.mark} />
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
