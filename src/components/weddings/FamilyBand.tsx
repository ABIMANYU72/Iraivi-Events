import { DrawPath } from "@/components/motion/DrawPath";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Section } from "@/components/ui/Section";
import styles from "./FamilyBand.module.css";

type FamilyBandProps = {
  /** Section ID from docs/Content.md, for example "z3.about.family" */
  section: string;
  id: string;
  heading: string;
  text: string;
};

/** A couple drawn as two heads and shoulders; the older pair is a little larger, with a line of grey hair. */
function Couple({ older }: { older?: boolean }) {
  return (
    <svg
      viewBox="0 0 64 56"
      className={styles.couple}
      data-older={older ? "true" : "false"}
      aria-hidden="true"
      focusable="false"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="21" cy="16" r="8" />
        <circle cx="43" cy="16" r="8" />
        <path d="M6 52c0-10 6-17 15-17s15 7 15 17" />
        <path d="M28 52c0-10 6-17 15-17s15 7 15 17" />
        {older ? <path d="M15 12c2-5 10-7 12-1M37 12c2-5 10-7 12-1" opacity="0.7" /> : null}
      </g>
    </svg>
  );
}

/**
 * The page's teal contrast band: ivory text, and a thin line drawn between two small icons, an
 * older couple and a younger one, to say that one family leads to the next. The line draws as the
 * band comes into view and the icons fade in at each end.
 */
export function FamilyBand({ section, id, heading, text }: FamilyBandProps) {
  return (
    <Section variant="secondary" labelledBy={id} dataSection={section} narrow>
      <SectionHeader divider="sprig" id={id} heading={heading} />
      <div className={styles.link} aria-hidden="true">
        <Reveal direction="scale" className={styles.end}>
          <Couple older />
        </Reveal>
        <DrawPath
          paths={["M2 10H298"]}
          viewBox="0 0 300 20"
          strokeWidth={2}
          seconds={1.4}
          className={styles.line}
        />
        <Reveal direction="scale" delay={400} className={styles.end}>
          <Couple />
        </Reveal>
      </div>
      <Reveal delay={150}>
        <p className={styles.text}>{text}</p>
      </Reveal>
    </Section>
  );
}
