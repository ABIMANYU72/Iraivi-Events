import Link from "next/link";
import styles from "./CaseStudyFilter.module.css";

export type FilterOption = { value: string; label: string; href: string };

type CaseStudyFilterProps = {
  label: string;
  options: FilterOption[];
  active: string;
};

/** Link-based filter, so it works without JavaScript and each state has a URL. */
export function CaseStudyFilter({ label, options, active }: CaseStudyFilterProps) {
  return (
    <nav aria-label={label} className={styles.nav}>
      <ul className={styles.list}>
        {options.map((option) => (
          <li key={option.value}>
            <Link
              href={option.href}
              className={styles.link}
              aria-current={option.value === active ? "page" : undefined}
              scroll={false}
            >
              {option.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
