import { PostMdx } from "@/components/sections/PostParts";
import { splitSections } from "./QuestionAccordion";
import styles from "./CateringGuide.module.css";

type Components = Record<string, React.ComponentType<never>>;

export type CateringPlan = {
  count: string;
  tagline: string;
  meals: Array<{ label: string; items: string[] }>;
  staff: string[];
  timing: string;
};

const MEAL_LABELS: Array<[RegExp, string]> = [
  [/breakfast/i, "Breakfast"],
  [/lunch/i, "Lunch"],
  [/evening|snack/i, "Evening"],
];

/** Reads the "### 20 guests — …" blocks of section 3 into three plans. */
export function parsePlans(body: string): { intro: string; plans: CateringPlan[]; note: string } {
  const parts = body.split(/^###\s+/m);
  const intro = (parts.shift() ?? "").trim();
  let note = "";
  const plans = parts.map((part) => {
    const lines = part.split(/\r?\n/);
    const [count = "", tagline = ""] = (lines.shift() ?? "").split(/\s+—\s+/);
    const plan: CateringPlan = {
      count: count.trim(),
      tagline: tagline.trim(),
      meals: [],
      staff: [],
      timing: "",
    };
    let target: string[] | null = null;
    for (const line of lines) {
      const when = /^\*\*When to start:\*\*\s*(.*)$/.exec(line);
      const important = /^\*\*Important:\*\*\s*(.*)$/.exec(line);
      const label = /^\*\*(.+?)\*\*\s*$/.exec(line);
      if (when?.[1]) {
        plan.timing = when[1];
        target = null;
      } else if (important) {
        note = `**Important:** ${important[1] ?? ""}`;
        target = null;
      } else if (label?.[1]) {
        if (/staff/i.test(label[1])) target = plan.staff;
        else {
          const meal = MEAL_LABELS.find(([pattern]) => pattern.test(label[1]!));
          const entry = { label: meal ? meal[1] : label[1], items: [] as string[] };
          plan.meals.push(entry);
          target = entry.items;
        }
      } else if (line.startsWith("- ") && target) {
        target.push(line.slice(2));
      }
    }
    return plan;
  });
  return { intro, plans, note };
}

type MenuCard = { title: string; rows: Array<{ label: string; text: string }> };

/** Reads "**20 guests — Title**" followed by "*Breakfast:* a • b" lines. */
function parseMenuCards(body: string): { intro: string; cards: MenuCard[] } {
  const introLines: string[] = [];
  const cards: MenuCard[] = [];
  for (const line of body.split(/\r?\n/)) {
    const title = /^\*\*(.+?)\*\*\s*$/.exec(line);
    const row = /^\*(.+?):\*\s*(.*)$/.exec(line);
    if (title?.[1]) cards.push({ title: title[1], rows: [] });
    else if (row?.[1] && cards.length > 0)
      cards.at(-1)!.rows.push({ label: row[1], text: row[2] ?? "" });
    else if (cards.length === 0) introLines.push(line);
  }
  return { intro: introLines.join("\n").trim(), cards };
}

function MenuCards({ cards }: { cards: MenuCard[] }) {
  return (
    <div className={styles.menus}>
      {cards.map((card) => (
        <article key={card.title} className={styles.leaf}>
          <h3>{card.title}</h3>
          {card.rows.map((row) => (
            <p key={row.label}>
              <strong>{row.label}</strong>
              {row.text.split("•").map((dish) => (
                <span key={dish}>{dish.trim()}</span>
              ))}
            </p>
          ))}
        </article>
      ))}
    </div>
  );
}

/** Long-scroll body of the catering post. Section 3 lives in the header tabs; section 4 is leaf cards. */
export function CateringGuide({ source, components }: { source: string; components: Components }) {
  const { intro, sections } = splitSections(source);
  return (
    <div className={styles.page}>
      <PostMdx source={intro} extraComponents={components} />
      {sections.map((section) => {
        const number = /^(\d+)\./.exec(section.title)?.[1];
        if (number === "3") {
          const { intro: planIntro, note } = parsePlans(section.body);
          return (
            <section key={section.title} className={styles.block}>
              <PostMdx
                source={`## ${section.title}\n\n${planIntro}\n\nThe full plan for each guest count is in the tabs at the top of this page.\n\n${note}`}
                extraComponents={components}
              />
            </section>
          );
        }
        if (number === "4") {
          const { intro: cardIntro, cards } = parseMenuCards(section.body);
          return (
            <section key={section.title} className={styles.block}>
              <PostMdx
                source={`## ${section.title}\n\n${cardIntro}`}
                extraComponents={components}
              />
              <MenuCards cards={cards} />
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
