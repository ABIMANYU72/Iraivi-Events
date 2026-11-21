import { PostMdx } from "@/components/sections/PostParts";
import { HomamGlossary, type HomamCard } from "./HomamGlossary";
import { splitSections } from "./QuestionAccordion";
import styles from "./GlossaryGuide.module.css";

type Components = Record<string, React.ComponentType<never>>;

/** Reads each "### 1. Name (Tamil)" block into a card: symbol, one-line meaning, tag and the longer text. */
function parseCards(body: string, components: Components): { intro: string; cards: HomamCard[] } {
  const parts = body.split(/^###\s+/m);
  const intro = (parts.shift() ?? "").trim();
  const cards = parts.map((part, index) => {
    const [heading = "", ...lines] = part.split(/\r?\n/);
    const named = /^\d+\.\s+(.*?)\s*\((.*)\)\s*$/.exec(heading);
    const name = named?.[1] ?? heading;
    const tamil = named?.[2] ?? "";
    const text = lines.join("\n");
    const symbol = /\*\*Symbol:\*\*\s*(.+)/.exec(text)?.[1]?.trim() ?? "🕉";
    const meaning = /\*\*Meaning:\*\*\s*(.+)/.exec(text)?.[1]?.trim() ?? "";
    const doneIn = /\*\*Done in:\*\*\s*(.+)/.exec(text)?.[1]?.trim() ?? "";
    const fixedTag = /^(60th|70th|80th)/.exec(doneIn)?.[1];
    const significance = text
      .replace(/\*\*Symbol:\*\*.*\n?/, "")
      .replace(/\*\*Meaning:\*\*.*\n?/, "")
      .replace(/\*\*Done in:\*\*.*\n?/, "")
      .replace(/\*\*Traditional significance:\*\*/, "")
      .trim();
    const note = doneIn && !fixedTag ? "" : doneIn ? `\n\n*${doneIn}*` : "";
    return {
      id: `homam-${index + 1}`,
      name,
      tamil,
      symbol,
      meaning,
      tag: fixedTag ?? "Ask your priest",
      fixed: Boolean(fixedTag),
      searchText: `${name} ${tamil} ${meaning} ${significance}`.toLowerCase(),
      body: <PostMdx source={`${significance}${note}`} extraComponents={components} />,
    };
  });
  return { intro, cards };
}

/** Glossary-card layout: the homam grid with search; every other section reads as normal text. */
export function GlossaryGuide({ source, components }: { source: string; components: Components }) {
  const { intro, sections } = splitSections(source);
  return (
    <div className={styles.page}>
      <PostMdx source={intro} extraComponents={components} />
      {sections.map((section) => {
        if (/^3\./.test(section.title)) {
          const { intro: lead, cards } = parseCards(section.body, components);
          return (
            <section key={section.title} className={styles.block}>
              <PostMdx source={`## ${section.title}\n\n${lead}`} extraComponents={components} />
              <HomamGlossary cards={cards} />
            </section>
          );
        }
        return (
          <section key={section.title} className={styles.block}>
            <PostMdx
              source={`## ${section.title}\n\n${section.body}`}
              extraComponents={components}
            />
          </section>
        );
      })}
    </div>
  );
}
