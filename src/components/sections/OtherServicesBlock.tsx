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
  section,
}: OtherServicesBlockProps) {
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
