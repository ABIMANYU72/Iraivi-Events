import { PostMdx } from "@/components/sections/PostParts";
import { splitSections } from "./QuestionAccordion";
import { TimeZoneBox } from "./TimeZoneBox";
import styles from "./JourneyGuide.module.css";

type Components = Record<string, React.ComponentType<never>>;

const STEPS = ["Plan", "Book", "Confirm", "Travel", "Ceremony", "Memories"] as const;
const ICONS = ["calendar", "check", "clipboard", "plane", "flower", "camera"] as const;

function StepIcon({ kind }: { kind: (typeof ICONS)[number] }) {
  return (
    <svg viewBox="0 0 48 48" className={styles.icon} aria-hidden="true" focusable="false">
      {kind === "calendar" ? (
        <>
          <rect x="8" y="11" width="32" height="29" rx="4" />
          <path d="M8 20h32M16 7v8M32 7v8" />
        </>
      ) : null}
      {kind === "check" ? (
        <>
          <rect x="8" y="11" width="32" height="29" rx="4" />
          <path d="M8 20h32M16 7v8M32 7v8M17 30l5 5 9-10" />
        </>
      ) : null}
      {kind === "clipboard" ? (
        <>
          <rect x="10" y="9" width="28" height="32" rx="4" />
          <path d="M18 6h12v7H18zM17 28l5 5 9-10" />
        </>
      ) : null}
      {kind === "plane" ? <path d="M5 28l38-14-8 22-10-8-6 7-1-10zM24 28l11-9" /> : null}
      {kind === "flower" ? (
        <>
          <circle cx="24" cy="24" r="5" />
          <path d="M24 19c-6-8-1-13 0-13s6 5 0 13zM24 29c-6 8-1 13 0 13s6-5 0-13zM19 24c-8-6-13-1-13 0s5 6 13 0zM29 24c8 6 13 1 13 0s-5-6-13 0z" />
        </>
      ) : null}
      {kind === "camera" ? (
        <>
          <path d="M6 16h9l3-5h12l3 5h9v24H6z" />
          <circle cx="24" cy="27" r="7" />
        </>
      ) : null}
    </svg>
  );
}

/** The six steps as one strip of icons, each linking to its step below. */
function JourneyStrip() {
  return (
    <nav className={styles.strip} aria-label="The six-step journey">
      <ol>
        {STEPS.map((label, index) => (
          <li key={label}>
            <a href={`#step-${index + 1}`}>
              <span className={styles.stripIcon}>
                <StepIcon kind={ICONS[index]!} />
              </span>
              <span className={styles.stripLabel}>
                <small>Step {index + 1}</small>
                {label}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function Steps({ body, components }: { body: string; components: Components }) {
  const parts = body.split(/^###\s+/m);
  const intro = (parts.shift() ?? "").trim();
  return (
    <>
      <PostMdx
        source={`## The six-step journey: From abroad to Thirukadaiyur\n\n${intro}`}
        extraComponents={components}
      />
      <ol className={styles.steps}>
        {parts.map((part) => {
          const [heading = "", ...rest] = part.split(/\r?\n/);
          const match = /^Step (\d)\s+—\s+(.*)$/.exec(heading);
          const content = rest.join("\n").trim();
          if (!match) {
            return (
              <li key={heading} className={styles.extra}>
                <div className={styles.card}>
                  <PostMdx source={`### ${heading}\n\n${content}`} extraComponents={components} />
                </div>
              </li>
            );
          }
          const index = Number(match[1]) - 1;
          return (
            <li key={heading} id={`step-${index + 1}`} className={styles.step}>
              <span className={styles.badge} aria-hidden="true">
                <StepIcon kind={ICONS[index]!} />
                <strong>{index + 1}</strong>
              </span>
              <div className={styles.card}>
                <p className={styles.stepLabel}>
                  Step {index + 1} · {STEPS[index]}
                </p>
                <PostMdx source={`### ${match[2]}\n\n${content}`} extraComponents={components} />
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}

/** Journey layout: an icon strip, six numbered steps joined by a line, a live time-zone box and a panel. */
export function JourneyGuide({ source, components }: { source: string; components: Components }) {
  const { intro, sections } = splitSections(source);
  return (
    <div className={styles.page}>
      <PostMdx source={intro} extraComponents={components} />
      <JourneyStrip />
      {sections.map((section) => {
        if (/^The six-step/.test(section.title)) {
          return (
            <section key={section.title} className={styles.block}>
              <Steps body={section.body} components={components} />
            </section>
          );
        }
        if (/^Time-zone/.test(section.title)) {
          const [beforeTable = "", afterTable = ""] = section.body.split(
            /\n(?=\| Where your family)/,
          );
          const [tableAndMore = "", panel = ""] = afterTable.split(/\n(?=### What we do)/);
          return (
            <section key={section.title} className={styles.block}>
              <PostMdx
                source={`## ${section.title}\n\n${beforeTable}`}
                extraComponents={components}
              />
              <TimeZoneBox />
              <PostMdx source={tableAndMore} extraComponents={components} />
              {panel ? (
                <div className={styles.panel}>
                  <PostMdx source={panel} extraComponents={components} />
                </div>
              ) : null}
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
