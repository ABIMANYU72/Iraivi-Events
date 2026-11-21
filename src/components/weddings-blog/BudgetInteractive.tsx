"use client";

import { Copy, RotateCcw } from "lucide-react";
import { useId, useState } from "react";
import {
  BUDGET_SPLIT,
  contingencyOf,
  extraGuestCost,
  formatINR,
  plannedAmounts,
} from "./budgetSplit";
import styles from "./BudgetPost.module.css";

const DEMO_TOTAL = 1000000;

/** A non-negative whole number from an input, or null when it is empty or invalid. */
function toAmount(value: string): number | null {
  if (value.trim() === "") return null;
  const number = Number(value.replace(/,/g, ""));
  return Number.isFinite(number) && number >= 0 ? number : null;
}

/** Planned versus actual by category. Enter a base budget; planned amounts follow the split. */
export function BudgetWorksheet() {
  const [totalText, setTotalText] = useState(String(DEMO_TOTAL));
  const [actuals, setActuals] = useState<string[]>(() => [...BUDGET_SPLIT, null].map(() => ""));
  const [copied, setCopied] = useState(false);
  const id = useId();

  const base = toAmount(totalText);
  const planned = base === null ? null : plannedAmounts(base);
  const contingency = base === null ? null : contingencyOf(base);
  const actualNumbers = actuals.map((value) => toAmount(value) ?? 0);
  const actualTotal = actualNumbers.reduce((sum, value) => sum + value, 0);
  const plannedWithContingency = base === null ? null : base + (contingency ?? 0);

  function setActual(index: number, value: string) {
    setActuals((current) => current.map((old, i) => (i === index ? value : old)));
  }

  async function copy() {
    const rows = [
      "Category\tPlanned\tActual\tNotes",
      ...BUDGET_SPLIT.map(
        (row, i) =>
          `${row.name}\t${planned ? Math.round(planned[i]!) : ""}\t${actuals[i] ?? ""}\t${row.note}`,
      ),
      `Contingency\t${contingency === null ? "" : Math.round(contingency)}\t${actuals[BUDGET_SPLIT.length] ?? ""}\tUse only when required`,
    ];
    try {
      await navigator.clipboard.writeText(rows.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  const rowList = [
    ...BUDGET_SPLIT.map((row, i) => ({
      name: row.name,
      note: row.note,
      planned: planned ? planned[i]! : null,
    })),
    { name: "Contingency", note: "Use only when required", planned: contingency },
  ];

  return (
    <div className={styles.sheet} data-section="z3.post.budgetsheet">
      <div className={styles.sheetTop}>
        <label htmlFor={`${id}-total`}>
          Your total base budget (₹)
          <input
            id={`${id}-total`}
            inputMode="numeric"
            value={totalText}
            onChange={(event) => setTotalText(event.target.value)}
            aria-describedby={`${id}-hint`}
          />
        </label>
        <p id={`${id}-hint`}>
          {base === null
            ? "Enter your total to see the planned amounts."
            : `Starts at ${formatINR(DEMO_TOTAL)} as a demonstration. Type your own total.`}
        </p>
      </div>
      <div className={styles.sheetScroll}>
        <table>
          <thead>
            <tr>
              <th scope="col">Category</th>
              <th scope="col">Planned</th>
              <th scope="col">Actual</th>
              <th scope="col">Notes</th>
            </tr>
          </thead>
          <tbody>
            {rowList.map((row, index) => {
              const actual = toAmount(actuals[index] ?? "");
              const over = actual !== null && row.planned !== null && actual > row.planned;
              return (
                <tr key={row.name} data-over={over}>
                  <th scope="row">{row.name}</th>
                  <td>{row.planned === null ? "–" : formatINR(row.planned)}</td>
                  <td>
                    <input
                      aria-label={`Actual amount for ${row.name}`}
                      inputMode="numeric"
                      placeholder="₹"
                      value={actuals[index] ?? ""}
                      onChange={(event) => setActual(index, event.target.value)}
                    />
                    {over ? <span className={styles.overTag}>Over</span> : null}
                  </td>
                  <td>{row.note}</td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row">Total with contingency</th>
              <td>{plannedWithContingency === null ? "–" : formatINR(plannedWithContingency)}</td>
              <td aria-live="polite">{formatINR(actualTotal)}</td>
              <td>
                {plannedWithContingency === null
                  ? ""
                  : actualTotal <= plannedWithContingency
                    ? `${formatINR(plannedWithContingency - actualTotal)} remaining`
                    : `${formatINR(actualTotal - plannedWithContingency)} over budget`}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
      <div className={styles.actions}>
        <button type="button" onClick={copy}>
          <Copy aria-hidden="true" size={16} /> {copied ? "Copied" : "Copy as a table"}
        </button>
        <button
          type="button"
          onClick={() => {
            setTotalText(String(DEMO_TOTAL));
            setActuals(actuals.map(() => ""));
          }}
        >
          <RotateCcw aria-hidden="true" size={16} /> Reset
        </button>
      </div>
    </div>
  );
}

type Tier = { guests: string; base: number };

/** Tabs for 200, 500 and 1,000 guests with hypothetical base budgets, split by category. */
export function BudgetTabs({ tiers }: { tiers: Tier[] }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const tier = tiers[active] ?? tiers[0];
  if (!tier) return null;
  const amounts = plannedAmounts(tier.base);
  const contingency = contingencyOf(tier.base);

  return (
    <div className={styles.tabs} data-section="z3.post.budgettabs">
      <div role="tablist" aria-label="Guest count" className={styles.tabList}>
        {tiers.map((item, index) => (
          <button
            key={item.guests}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-selected={active === index}
            aria-controls={`${id}-panel`}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") setActive((active + 1) % tiers.length);
              if (event.key === "ArrowLeft") setActive((active - 1 + tiers.length) % tiers.length);
            }}
          >
            <strong>{item.guests}</strong>
            <span>guests</span>
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${active}`}
        className={styles.panel}
      >
        <p className={styles.badge}>Hypothetical arithmetic example, not a local price</p>
        <dl className={styles.totals}>
          <div>
            <dt>Demonstration base budget</dt>
            <dd>{formatINR(tier.base)}</dd>
          </div>
          <div>
            <dt>10% contingency</dt>
            <dd>{formatINR(contingency)}</dd>
          </div>
          <div data-total="true">
            <dt>Demonstration total</dt>
            <dd>{formatINR(tier.base + contingency)}</dd>
          </div>
        </dl>
        <ul className={styles.breakdown}>
          {BUDGET_SPLIT.map((row, i) => (
            <li key={row.name}>
              <span>{row.name}</span>
              <span>{row.share}%</span>
              <strong>{formatINR(amounts[i]!)}</strong>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Extra cost of added guests, from the per-guest costs the reader enters. */
export function ExtraGuests() {
  const [guests, setGuests] = useState("50");
  const [food, setFood] = useState("300");
  const [other, setOther] = useState("");
  const id = useId();

  const g = toAmount(guests);
  const f = toAmount(food);
  const o = toAmount(other) ?? 0;
  const result = g !== null && f !== null ? extraGuestCost(g, f, o) : null;

  return (
    <div className={styles.extra} data-section="z3.post.extraguests">
      <p className={styles.formula}>
        Additional guest cost = Guests × (food cost per guest + other variable cost per guest)
      </p>
      <div className={styles.extraRow}>
        <label htmlFor={`${id}-g`}>
          Extra guests
          <input
            id={`${id}-g`}
            inputMode="numeric"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
          />
        </label>
        <label htmlFor={`${id}-f`}>
          Food cost per guest (₹)
          <input
            id={`${id}-f`}
            inputMode="numeric"
            value={food}
            onChange={(e) => setFood(e.target.value)}
          />
        </label>
        <label htmlFor={`${id}-o`}>
          Other cost per guest (₹)
          <input
            id={`${id}-o`}
            inputMode="numeric"
            value={other}
            placeholder="0"
            onChange={(e) => setOther(e.target.value)}
          />
        </label>
        <p className={styles.extraResult} aria-live="polite">
          <strong>{result === null ? "–" : formatINR(result)}</strong>
          <span>extra, before any step changes</span>
        </p>
      </div>
    </div>
  );
}
