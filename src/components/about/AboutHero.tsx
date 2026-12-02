import { Flame } from "lucide-react";
import Image from "next/image";
import type { CSSProperties } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import styles from "./AboutHero.module.css";

/*
 * TODO(owner): fill these in. They are left empty on purpose; nothing is invented.
 * While FATHER_NAME is empty the caption card is hidden and no founder is added to the
 * structured data. FATHER_QUOTE must be his own words; while it is empty no quote is shown.
 */
export const FATHER_NAME: string = ""; // [FATHER'S NAME]
export const FATHER_ROLE: string = ""; // [ROLE, e.g. Founder]
export const FATHER_QUOTE: string = ""; // optional, one line

/** The alt text of the portrait; a neutral line until the name and role are filled in. */
export function portraitAlt(name: string = FATHER_NAME, role: string = FATHER_ROLE): string {
  return name && role
    ? `Portrait of ${name}, ${role} of Iraivi Events, smiling and welcoming visitors`
    : "Portrait of a member of Iraivi Events, smiling and welcoming visitors";
}

type AboutHeroProps = {
  /** Section ID from docs/Content.md */
  section: string;
  eyebrow: string;
  title: string;
  subline: string;
  call: { label: string; href: string };
  readStory: { label: string; href: string };
  chips: string[];
  chipsLabel: string;
  portrait: { file: string; width: number; height: number };
};

/** The order in which the pieces rise into place */
const step = (index: number) => ({ "--i": index }) as CSSProperties;

/** Text on the left, the portrait in a temple arch on the right; one column on phones. */
export function AboutHero({
  section,
  eyebrow,
  title,
  subline,
  call,
  readStory,
  chips,
  chipsLabel,
  portrait,
}: AboutHeroProps) {
  return (
    <section className={styles.hero} data-section={section} aria-labelledby="about-title">
      <GopuramArt />
      <Container>
        <div className={styles.grid}>
          <div className={styles.copy}>
            <p className={`${styles.eyebrow} ${styles.rise}`} style={step(0)}>
              {eyebrow}
            </p>
            <h1 id="about-title" className={`${styles.title} ${styles.rise}`} style={step(1)}>
              {title}
            </h1>
            <p className={`${styles.subline} ${styles.rise}`} style={step(2)}>
              {subline}
            </p>
            <div className={`${styles.actions} ${styles.rise}`} style={step(3)}>
              <Button href={call.href} variant="primary">
                {call.label}
              </Button>
              <Button href={readStory.href} variant="secondary">
                {readStory.label}
              </Button>
            </div>
            <ul
              className={`${styles.chips} ${styles.rise}`}
              style={step(4)}
              aria-label={chipsLabel}
            >
              {chips.map((chip) => (
                <li key={chip}>{chip}</li>
              ))}
            </ul>
          </div>

          <div className={`${styles.portrait} ${styles.rise}`} style={step(5)}>
            <div className={styles.stage}>
              <span className={styles.glow} aria-hidden="true" />
              <span className={styles.outlineFar} aria-hidden="true" />
              <span className={styles.outline} aria-hidden="true" />
              <div className={styles.arch}>
                <Image
                  src={portrait.file}
                  alt={portraitAlt()}
                  width={portrait.width}
                  height={portrait.height}
                  sizes="(min-width: 1024px) 480px, 80vw"
                  loading="eager"
                  fetchPriority="high"
                  className={styles.image}
                />
              </div>
              {FATHER_NAME ? (
                <p className={styles.caption}>
                  <Flame aria-hidden="true" size={22} />
                  <span>
                    <strong>{FATHER_NAME}</strong>
                    {FATHER_ROLE ? <span>{FATHER_ROLE}</span> : null}
                  </span>
                </p>
              ) : null}
            </div>
            {FATHER_QUOTE ? <blockquote className={styles.quote}>{FATHER_QUOTE}</blockquote> : null}
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Faint line drawing of a temple tower: tiers, a barrel roof and its finials. Inline, decorative. */
function GopuramArt() {
  const tiers = [0, 1, 2, 3, 4, 5];
  return (
    <svg
      className={styles.gopuram}
      viewBox="0 0 400 520"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      focusable="false"
    >
      {tiers.map((tier) => {
        const half = 180 - tier * 24;
        const y = 440 - tier * 62;
        return (
          <g key={tier}>
            <path d={`M${200 - half} ${y + 50}H${200 + half}`} />
            <path
              d={`M${200 - half + 12} ${y + 50}L${200 - half + 22} ${y}H${200 + half - 22}L${200 + half - 12} ${y + 50}`}
            />
            <path d={`M${200 - half + 14} ${y - 12}H${200 + half - 14}`} />
            <path d={`M188 ${y + 50}v-22a12 12 0 0 1 24 0v22`} />
          </g>
        );
      })}
      <path d="M150 70c0-34 100-34 100 0Z" />
      <path d="M170 44v-16M200 40V14M230 44v-16M20 492h360M8 510h384" />
    </svg>
  );
}
