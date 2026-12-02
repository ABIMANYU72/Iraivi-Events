import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import styles from "./AboutCta.module.css";

type Action = { label: string; href: string };
type Path = { title: string; text: string; actions: Action[] };

type AboutCtaProps = {
  section: string;
  heading: string;
  paths: Path[];
};

/** The closing band: a milestone ceremony or a wedding, side by side. */
export function AboutCta({ section, heading, paths }: AboutCtaProps) {
  return (
    <Section variant="maroon" dataSection={section} labelledBy="about-cta-title">
      <div className={styles.wrap}>
        <Heading level={2} id="about-cta-title">
          {heading}
        </Heading>
        <div className={styles.paths}>
          {paths.map((path) => (
            <div key={path.title} className={styles.path}>
              <Heading level={3} size={3}>
                {path.title}
              </Heading>
              <p>{path.text}</p>
              <div className={styles.actions}>
                {path.actions.map((action, index) => (
                  <Button
                    key={action.href}
                    href={action.href}
                    variant={index === 0 ? "primary" : "secondary"}
                  >
                    {action.label}
                  </Button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
