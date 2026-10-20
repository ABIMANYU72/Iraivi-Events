import { Button, type ButtonVariant } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { Section, type SectionVariant } from "@/components/ui/Section";
import { SectionHeader } from "./SectionHeader";
import styles from "./InfoBand.module.css";

export type InfoBandAction = { label: string; href: string; variant?: ButtonVariant };
export type InfoBandItem = { title: string; text?: string };
export type InfoBandGroup = {
  id: string;
  title: string;
  chips: string[];
  action?: InfoBandAction;
};

type InfoBandProps = {
  /** Section ID from docs/Content.md, for example "z1.home.approach"; becomes `data-section` */
  section: string;
  /** Heading id, also used for aria-labelledby */
  id: string;
  heading?: string;
  subheading?: string;
  /** Paragraph under the heading */
  text?: string;
  /** Short statements shown as a list */
  notes?: string[];
  /** Cards with a title and optional text */
  items?: InfoBandItem[];
  /** Number the cards (a sequence of steps) */
  numbered?: boolean;
  /** Plain ordered steps (one line each) */
  steps?: string[];
  chips?: string[];
  /** Titled columns of chips, each with an optional button */
  groups?: InfoBandGroup[];
  /** Quiet closing line */
  footnote?: string;
  actions?: InfoBandAction[];
  variant?: SectionVariant;
  divider?: "ornament" | "sprig";
  ornament?: boolean;
  /** Use a narrow reading column */
  narrow?: boolean;
  /** Left-align the heading and text */
  align?: "start" | "center";
  level?: 1 | 2;
};

/**
 * A flexible content band: heading, paragraph, notes, cards, steps, chips and buttons.
 * Every block is optional and the band renders nothing when it has no content, so sections the
 * owner has not filled in yet hide themselves.
 */
export function InfoBand({
  section,
  id,
  heading,
  subheading,
  text,
  notes = [],
  items = [],
  numbered = false,
  steps = [],
  chips = [],
  groups = [],
  footnote,
  actions = [],
  variant = "ivory",
  divider,
  ornament,
  narrow,
  align = "center",
  level = 2,
}: InfoBandProps) {
  const hasBody =
    Boolean(text) ||
    notes.length > 0 ||
    items.length > 0 ||
    steps.length > 0 ||
    chips.length > 0 ||
    groups.length > 0;
  if (!hasBody) return null;

  const dark = variant === "maroon" || variant === "secondary";
  return (
    <Section
      variant={variant}
      labelledBy={heading ? id : undefined}
      narrow={narrow}
      dataSection={section}
    >
      <div className={styles.band} data-align={align} data-tone={dark ? "dark" : "light"}>
        {heading ? (
          <SectionHeader
            id={id}
            heading={heading}
            subheading={subheading}
            level={level}
            divider={divider}
            ornament={ornament}
            align={align}
          />
        ) : null}
        {text ? <p className={styles.text}>{text}</p> : null}
        {notes.length > 0 ? (
          <ul className={styles.notes}>
            {notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        ) : null}
        {items.length > 0 ? (
          <ol className={styles.items} data-count={items.length} data-numbered={numbered}>
            {items.map((item) => (
              <li key={item.title} className={`card-surface ${styles.item}`}>
                <Heading level={3} size={3}>
                  {item.title}
                </Heading>
                {item.text ? <p>{item.text}</p> : null}
              </li>
            ))}
          </ol>
        ) : null}
        {steps.length > 0 ? (
          <ol className={styles.steps}>
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        ) : null}
        {chips.length > 0 ? (
          <ul className={styles.chips}>
            {chips.map((chip) => (
              <li key={chip}>{chip}</li>
            ))}
          </ul>
        ) : null}
        {groups.length > 0 ? (
          <div className={styles.groups} data-count={groups.length}>
            {groups.map((group) => (
              <div key={group.id} className={`card-surface ${styles.group}`} data-group={group.id}>
                <Heading level={3} size={3}>
                  {group.title}
                </Heading>
                <ul className={styles.chips}>
                  {group.chips.map((chip) => (
                    <li key={chip}>{chip}</li>
                  ))}
                </ul>
                {group.action ? (
                  <Button href={group.action.href} variant={group.action.variant ?? "secondary"}>
                    {group.action.label}
                  </Button>
                ) : null}
              </div>
            ))}
          </div>
        ) : null}
        {footnote ? <p className={styles.footnote}>{footnote}</p> : null}
        {actions.length > 0 ? (
          <div className={styles.actions}>
            {actions.map((action) => (
              <Button key={action.href} href={action.href} variant={action.variant ?? "primary"}>
                {action.label}
              </Button>
            ))}
          </div>
        ) : null}
      </div>
    </Section>
  );
}
