import { PostMdx } from "@/components/sections/PostParts";
import { splitSections } from "./QuestionAccordion";
import { StayMap } from "./StayMap";
import styles from "./StayGuide.module.css";

type Components = Record<string, React.ComponentType<never>>;

type StayCardData = {
  title: string;
  bestFor: string;
  groups: Array<{ label: string; items: string[] }>;
};

/** Reads the "### " blocks of a section as stay cards: a "Best for" line and bold-labelled bullet groups. */
function parseCards(body: string): { intro: string; cards: StayCardData[] } {
  const parts = body.split(/^###\s+/m);
  const intro = (parts.shift() ?? "").trim();
  const cards = parts.map((part) => {
    const lines = part.split(/\r?\n/);
    const title = (lines.shift() ?? "").trim();
    let bestFor = "";
    const groups: StayCardData["groups"] = [];
    for (const line of lines) {
      const best = /^\*\*Best for:\*\*\s*(.*)$/.exec(line);
      const label = /^\*\*(.+?)\*\*\s*$/.exec(line);
      if (best?.[1]) bestFor = best[1];
      else if (label?.[1]) groups.push({ label: label[1], items: [] });
      else if (line.startsWith("- ") && groups.length > 0) groups.at(-1)!.items.push(line.slice(2));
    }
    return { title, bestFor, groups };
  });
  return { intro, cards };
}

const ICONS = ["cottage", "lodge", "hotel", "town"] as const;

function StayIcon({ kind }: { kind: (typeof ICONS)[number] }) {
  return (
    <svg viewBox="0 0 48 48" className={styles.icon} aria-hidden="true" focusable="false">
      {kind === "cottage" ? (
        <>
          <path d="M6 24L24 8l18 16" />
          <path d="M11 22v18h26V22" />
          <path d="M20 40V29h8v11" />
        </>
      ) : null}
      {kind === "lodge" ? (
        <>
          <path d="M6 34V14M6 28h36v6M6 34h36" />
          <rect x="12" y="20" width="10" height="8" rx="3" />
          <path d="M28 28v-4a4 4 0 014-4h10" />
        </>
      ) : null}
      {kind === "hotel" ? (
        <>
          <rect x="10" y="8" width="28" height="32" rx="2" />
          <path d="M17 16h4M27 16h4M17 24h4M27 24h4" />
          <path d="M21 40v-8h6v8" />
        </>
      ) : null}
      {kind === "town" ? (
        <>
          <path d="M24 42S10 28 10 19a14 14 0 0128 0c0 9-14 23-14 23z" />
          <circle cx="24" cy="19" r="5" />
        </>
      ) : null}
    </svg>
  );
}

function StayCards({ cards }: { cards: StayCardData[] }) {
  return (
    <div className={styles.cards}>
      {cards.map((card, index) => (
        <article key={card.title} className={styles.card} data-tone={index % 2 === 0 ? "a" : "b"}>
          <header className={styles.cardHead}>
            <StayIcon kind={ICONS[index % ICONS.length]!} />
            <h3>{card.title}</h3>
          </header>
          <p className={styles.bestFor}>
            <strong>Best for:</strong> {card.bestFor}
          </p>
          {card.groups.map((group, groupIndex) => (
            <div
              key={group.label}
              className={styles.group}
              data-kind={groupIndex === 0 ? "pro" : "con"}
            >
              <p className={styles.groupLabel}>{group.label}</p>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </article>
      ))}
    </div>
  );
}

/** Card-grid layout: the map first, stay-type cards in the middle, the group-size table below. */
export function StayGuide({ source, components }: { source: string; components: Components }) {
  const { intro, sections } = splitSections(source);
  return (
    <div className={styles.page}>
      <div className={styles.block}>
        <PostMdx source={intro} extraComponents={components} />
      </div>
      <StayMap />
      {sections.map((section) => {
        const number = /^(\d+)\./.exec(section.title)?.[1];
        if (number === "3") {
          const { intro: cardsIntro, cards } = parseCards(section.body);
          return (
            <section key={section.title} className={styles.block}>
              <PostMdx
                source={`## ${section.title}\n\n${cardsIntro}`}
                extraComponents={components}
              />
              <StayCards cards={cards} />
            </section>
          );
        }
        return (
          <section
            key={section.title}
            className={styles.block}
            data-kind={number === "4" ? "table" : number === "7" ? "warn" : undefined}
          >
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
