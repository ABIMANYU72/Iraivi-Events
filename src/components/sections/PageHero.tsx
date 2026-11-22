import type { ReactNode } from "react";
import { GradientMesh } from "@/components/graphics/GradientMesh";
import { GarlandLine } from "@/components/graphics/GarlandLine";
import { KolamTile } from "@/components/graphics/KolamTile";
import { LotusLine } from "@/components/graphics/LotusLine";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { WaveBand } from "@/components/ui/ornaments/WaveBand";
import styles from "./PageHero.module.css";

export type HeroChip = { label: string; href: string };

type PageHeroProps = {
  /** Section ID from docs/Content.md, for example "z1.services.hero" */
  section: string;
  /** Heading id, for aria-labelledby */
  id: string;
  title: string;
  intro?: string;
  eyebrow?: string;
  align?: "center" | "start";
  /** Short links under the intro that jump to a part of the page */
  chips?: HeroChip[];
  /** Beside the text (wide screens) or below it (narrow) */
  aside?: ReactNode;
  /** The aside stands on the bottom edge of the hero (a cut-out portrait) instead of floating in the padding */
  asideBleed?: boolean;
  /** Extra content under the intro, such as a large phone number */
  children?: ReactNode;
  /** A full-width strip under the text, such as an illustration */
  strip?: ReactNode;
  /** Draw a soft wave along the bottom edge in the colour of the next section */
  wave?: boolean;
  /** The faint drawing behind the title: a large lotus (default) or kolam patches in the top corners (Zone 2) */
  decor?: "lotus" | "kolam" | "garland";
};

/**
 * The compact page hero used on the inner pages: a soft gradient, a large faint lotus, the page
 * title (the words settle into place on load), an intro and optional chips. The title is the
 * page's only h1.
 */
export function PageHero({
  section,
  id,
  title,
  intro,
  eyebrow,
  align = "center",
  chips = [],
  aside,
  asideBleed = false,
  children,
  strip,
  wave = false,
  decor = "lotus",
}: PageHeroProps) {
  return (
    <section className={styles.hero} aria-labelledby={id} data-section={section}>
      <GradientMesh tone="maroon" />
      {decor === "garland" ? (
        <div className={styles.garland} aria-hidden="true">
          <GarlandLine />
        </div>
      ) : decor === "kolam" ? (
        <>
          <div className={styles.kolamLeft} aria-hidden="true">
            <KolamTile opacity={0.16} />
          </div>
          <div className={styles.kolamRight} aria-hidden="true">
            <KolamTile opacity={0.16} />
          </div>
        </>
      ) : (
        <LotusLine className={styles.lotus} />
      )}
      <div
        className={styles.inner}
        data-align={align}
        data-aside={aside ? "true" : "false"}
        data-bleed={aside && asideBleed ? "true" : undefined}
      >
        <div className={styles.copy}>
          {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
          <SplitHeading level={1} id={id} align={align} animateOnLoad>
            {title}
          </SplitHeading>
          {intro ? <p className={styles.intro}>{intro}</p> : null}
          {children}
          {chips.length > 0 ? (
            <ul className={styles.chips}>
              {chips.map((chip, index) => (
                <li key={chip.href} style={{ "--i": index } as React.CSSProperties}>
                  <a href={chip.href} className={styles.chip}>
                    {chip.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        {aside ? <div className={styles.aside}>{aside}</div> : null}
      </div>
      {strip ? <div className={styles.strip}>{strip}</div> : null}
      {wave ? (
        <div className={styles.wave} aria-hidden="true">
          <WaveBand variant="soft" />
        </div>
      ) : null}
    </section>
  );
}
