import { FaqList, type FaqGroup } from "@/components/sections/FaqList";
import { Section, type SectionVariant } from "@/components/ui/Section";
import { FaqCategoryNav } from "./FaqCategoryNav";
import type { LucideIcon } from "lucide-react";
import styles from "./FaqGroups.module.css";

type FaqGroupsProps = {
  /** Section ID from docs/Content.md, for example "z1.faqs.groups" */
  section: string;
  /** Names the category navigation */
  label: string;
  groups: FaqGroup[];
  variant?: SectionVariant;
  /** Icon per category id (defaults to the Zone 1 set) */
  icons?: Record<string, LucideIcon>;
};

/** The questions in their categories, with a sticky category list on the left on wide screens. */
export function FaqGroups({ section, label, groups, variant = "ivory", icons }: FaqGroupsProps) {
  const visible = groups.filter((group) => group.items.length > 0);
  if (visible.length === 0) return null;
  return (
    <Section variant={variant} dataSection={section}>
      <div className={styles.layout}>
        <aside className={styles.side}>
          <FaqCategoryNav
            label={label}
            icons={icons}
            categories={visible.map((group) => ({ id: group.id, label: group.label }))}
          />
        </aside>
        <div className={styles.main}>
          <FaqList groups={visible} />
        </div>
      </div>
    </Section>
  );
}
