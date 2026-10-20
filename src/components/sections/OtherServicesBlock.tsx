import { Landmark } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { Section, type SectionVariant } from "@/components/ui/Section";
import styles from "./OtherServicesBlock.module.css";

type OtherServicesBlockProps = {
  heading: string;
  text?: string;
  buttonLabel: string;
  href: string;
  variant?: SectionVariant;
  /** Zone 2: a soft sandal card with an arrow on the button */
  soft?: boolean;
  /** Zone 3: a slim horizontal banner with a small temple icon and an arrow that slides */
  banner?: boolean;
  /** Section ID from docs/Content.md, for example "z2.about.backlink" */
  section?: string;
};

/** A short pointer to another zone's service. Copy and target come from config and content. */
export function OtherServicesBlock({
  heading,
  text,
  buttonLabel,
  href,
  variant = "ivory",
  soft = false,
  banner = false,
  section,
}: OtherServicesBlockProps) {
  if (banner) {
    return (
      <Section
        variant={variant}
        labelledBy="other-services-heading"
        dataSection={section}
        className={styles.bannerSection}
      >
        <div className={styles.banner}>
          <span className={styles.temple} aria-hidden="true">
            <Landmark size={28} />
          </span>
          <div className={styles.bannerText}>
            <Heading level={2} size={3} id="other-services-heading">
              {heading}
            </Heading>
            {text ? <p>{text}</p> : null}
          </div>
          <Button href={href} variant="secondary" arrow>
            {buttonLabel}
          </Button>
        </div>
      </Section>
    );
  }
  return (
    <Section variant={variant} labelledBy="other-services-heading" dataSection={section} narrow>
      <div className={`${styles.block} ${soft ? styles.soft : ""}`}>
        <Heading level={2} size={3} id="other-services-heading">
          {heading}
        </Heading>
        {text ? <p>{text}</p> : null}
        <Button href={href} variant="secondary" arrow={soft}>
          {buttonLabel}
        </Button>
      </div>
    </Section>
  );
}
