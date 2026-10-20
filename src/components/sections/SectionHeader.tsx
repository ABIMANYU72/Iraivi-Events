import { Heading } from "@/components/ui/Heading";
import { OrnamentDivider } from "@/components/ui/ornaments/OrnamentDivider";
import styles from "./SectionHeader.module.css";

type SectionHeaderProps = {
  id: string;
  heading: string;
  subheading?: string;
  level?: 1 | 2;
  align?: "start" | "center";
};

export function SectionHeader({
  id,
  heading,
  subheading,
  level = 2,
  align = "center",
}: SectionHeaderProps) {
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
