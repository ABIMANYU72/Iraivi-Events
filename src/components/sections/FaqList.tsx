import Link from "next/link";
import { Accordion } from "@/components/ui/Accordion";
import { Heading } from "@/components/ui/Heading";
import styles from "./FaqList.module.css";

export type FaqGroup = {
  id: string;
  label: string;
  items: Array<{
    id: string;
    question: string;
    answer: string;
    /** Optional link shown after the answer */
    link?: { label: string; href: string };
  }>;
};

/** FAQs grouped by category; each question is deep-linkable through its id (#q-quote). */
export function FaqList({ groups }: { groups: FaqGroup[] }) {
  return (
    <div className={styles.groups}>
      {groups
        .filter((group) => group.items.length > 0)
        .map((group) => (
          <section key={group.id} aria-labelledby={`faq-group-${group.id}`}>
            <Heading level={2} size={3} id={`faq-group-${group.id}`}>
              {group.label}
            </Heading>
            <Accordion
              syncWithHash
              headingLevel={3}
              items={group.items.map((item) => ({
                id: item.id,
                title: item.question,
                content: (
                  <>
                    <p>{item.answer}</p>
                    {item.link ? (
                      <p>
                        <Link href={item.link.href}>{item.link.label}</Link>
                      </p>
                    ) : null}
                  </>
                ),
              }))}
            />
          </section>
        ))}
    </div>
  );
}
