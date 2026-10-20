import { Heading } from "@/components/ui/Heading";
import { OrnamentHeading } from "@/components/ui/OrnamentHeading";
import { OrnamentDivider } from "@/components/ui/ornaments/OrnamentDivider";
import styles from "./SectionHeader.module.css";

type SectionHeaderProps = {
  id: string;
  heading: string;
  subheading?: string;
  level?: 1 | 2;
  align?: "start" | "center";
  /** Zone 2 style: ornament, heading, ornament */
  ornament?: boolean;
};

export function SectionHeader({
  id,
  heading,
  subheading,
  level = 2,
  align = "center",
  ornament = false,
}: SectionHeaderProps) {
  if (ornament) {
    return (
      <OrnamentHeading level={level} id={id} subheading={subheading}>
        {heading}
      </OrnamentHeading>
    );
  }
  return (
    <header className={styles.header} data-align={align}>
      <Heading level={level} id={id} align={align}>
        {heading}
      </Heading>
      {subheading ? <p className={styles.sub}>{subheading}</p> : null}
      {align === "center" ? <OrnamentDivider /> : null}
    </header>
  );
}
