import { Stagger } from "@/components/motion/Stagger";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Heading } from "@/components/ui/Heading";
import { Section, type SectionVariant } from "@/components/ui/Section";
import styles from "./TeamGrid.module.css";

export type TeamCardData = { name: string; role: string; bio?: string };

type TeamGridProps = {
  /** Section ID from docs/Content.md, for example "z1.about.team" */
  section: string;
  id: string;
  heading: string;
  members: TeamCardData[];
  variant?: SectionVariant;
};

/**
 * Round gold-ringed cards for the team. Hides itself while there are no members (the owner adds
 * them in the content file). Until a photo field exists the circle shows the person's initial.
 */
export function TeamGrid({ section, id, heading, members, variant = "ivory" }: TeamGridProps) {
  if (members.length === 0) return null;
  return (
    <Section variant={variant} labelledBy={id} dataSection={section}>
      <SectionHeader id={id} heading={heading} />
      <Stagger as="ul" itemAs="li" step={110} className={styles.grid}>
        {members.map((member) => (
          <article key={member.name} className={styles.card}>
            <div className={styles.ring} aria-hidden="true">
              <span>{member.name.charAt(0)}</span>
            </div>
            <Heading level={3}>{member.name}</Heading>
            <p className={styles.role}>{member.role}</p>
            {member.bio ? <p className={styles.bio}>{member.bio}</p> : null}
          </article>
        ))}
      </Stagger>
    </Section>
  );
}
