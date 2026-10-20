"use client";

import {
  Bell,
  CalendarCheck,
  CircleHelp,
  Flower2,
  Leaf,
  Sprout,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import styles from "./FaqCategoryNav.module.css";

type FaqCategoryNavProps = {
  /** Names the navigation, for example the page title */
  label: string;
  categories: Array<{ id: string; label: string }>;
  /** Zone 2 uses a temple bell and lotus for its categories */
  icons?: Record<string, LucideIcon>;
};

const ICONS: Record<string, LucideIcon> = {
  booking: CalendarCheck,
  services: Flower2,
  general: CircleHelp,
};

/** Zone 3: leaf and sprig icons for the wedding questions */
export const SPRIG_ICONS: Record<string, LucideIcon> = {
  booking: CalendarCheck,
  services: Sprout,
  families: Users,
  general: Leaf,
};

/** Zone 2: temple bell, lotus and the calendar for booking questions */
export const DEVOTIONAL_ICONS: Record<string, LucideIcon> = {
  booking: CalendarCheck,
  ceremonies: Bell,
  arrangements: Flower2,
  general: CircleHelp,
};

/**
 * The FAQ categories as a list of links with an icon each: sticky beside the questions on wide
 * screens, a row of chips above them on phones. The category being read is highlighted.
 */
export function FaqCategoryNav({ label, categories, icons = ICONS }: FaqCategoryNavProps) {
  const [current, setCurrent] = useState(categories[0]?.id ?? "");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const elements = categories
      .map((category) => document.getElementById(`faq-group-${category.id}`))
      .filter((element): element is HTMLElement => element !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        const first = visible.sort(
          (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
        )[0];
        if (first) setCurrent(first.target.id.replace("faq-group-", ""));
      },
      { rootMargin: "-15% 0px -65% 0px" },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [categories]);

  return (
    <nav aria-label={label} className={styles.nav}>
      <ul className={styles.list}>
        {categories.map((category) => {
          const Icon = icons[category.id] ?? CircleHelp;
          return (
            <li key={category.id}>
              <a
                href={`#faq-group-${category.id}`}
                className={styles.link}
                aria-current={current === category.id ? "location" : undefined}
              >
                <Icon aria-hidden="true" size={20} />
                {category.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
