import { Heading } from "./Heading";
import { LotusMark } from "./ornaments/LotusMark";
import styles from "./OrnamentHeading.module.css";

type OrnamentHeadingProps = {
  level?: 1 | 2 | 3;
  id?: string;
  children: string;
  subheading?: string;
};

/** Ornament, heading, ornament: the section title style of the Milestone Weddings zone. */
export function OrnamentHeading({ level = 2, id, children, subheading }: OrnamentHeadingProps) {
  return (
    <header className={styles.wrap}>
      <div className={styles.row}>
        <span className={styles.rule} aria-hidden="true" />
        <LotusMark size={22} className={styles.mark} />
        <Heading level={level} id={id} className={styles.heading}>
          {children}
        </Heading>
        <LotusMark size={22} className={styles.mark} />
        <span className={styles.rule} aria-hidden="true" />
      </div>
      {subheading ? <p className={styles.sub}>{subheading}</p> : null}
    </header>
  );
}
