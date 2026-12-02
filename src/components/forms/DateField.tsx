"use client";

import { CalendarDays, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import {
  addDays,
  addMonths,
  fromIso,
  longDate,
  MONTHS,
  monthGrid,
  shortDate,
  toIso,
  WEEKDAYS,
} from "./calendar";
import { useEnhanced, useNativeValue, usePopover } from "./useFieldControl";
import styles from "./PickerField.module.css";

type DateFieldProps = {
  id: string;
  name: string;
  label: string;
  disabled?: boolean;
  invalid?: boolean;
  describedBy?: string;
};

/**
 * A calendar in the site's own design. The native date input stays as the form's field (and is all
 * there is without JavaScript). Days that have passed cannot be picked. Arrows move by day and
 * week, Page Up and Page Down by month, Home and End to the ends of the week, Escape closes.
 */
export function DateField({ id, name, label, disabled, invalid, describedBy }: DateFieldProps) {
  const enhanced = useEnhanced();
  const inputRef = useRef<HTMLInputElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLTableElement>(null);
  const [value, commit] = useNativeValue(inputRef);
  const { open, setOpen, wrapRef } = usePopover();
  // Set when the calendar opens: "today" is only ever read in the browser
  const [today, setToday] = useState<Date>(() => new Date(2000, 0, 1));
  const [cursor, setCursor] = useState<Date>(today);
  const moveFocus = useRef(false);
  const selected = fromIso(value);
  const todayIso = toIso(today);
  const dialogId = `${id}-calendar`;

  const clamp = (date: Date) => (toIso(date) < todayIso ? today : date);
  const atFirstMonth = toIso(new Date(cursor.getFullYear(), cursor.getMonth(), 1)) <= todayIso;

  useEffect(() => {
    if (!open) return;
    dialogRef.current?.scrollIntoView?.({ block: "nearest" });
  }, [open]);

  useEffect(() => {
    if (!open || !moveFocus.current) return;
    moveFocus.current = false;
    gridRef.current?.querySelector<HTMLButtonElement>('button[tabindex="0"]')?.focus({
      preventScroll: true,
    });
  }, [open, cursor]);

  // Escape closes from anywhere inside, and focus goes back to the field
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!open || !wrap) return;
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setOpen(false);
      buttonRef.current?.focus();
    };
    wrap.addEventListener("keydown", onKey);
    return () => wrap.removeEventListener("keydown", onKey);
  }, [open, setOpen, wrapRef]);

  function show() {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    setToday(start);
    setCursor(selected && toIso(selected) >= toIso(start) ? selected : start);
    moveFocus.current = true;
    setOpen(true);
  }

  function close() {
    setOpen(false);
    buttonRef.current?.focus();
  }

  function pick(next: string) {
    commit(next);
    close();
  }

  function onGridKey(event: KeyboardEvent<HTMLTableElement>) {
    const moves: Record<string, () => Date> = {
      ArrowLeft: () => addDays(cursor, -1),
      ArrowRight: () => addDays(cursor, 1),
      ArrowUp: () => addDays(cursor, -7),
      ArrowDown: () => addDays(cursor, 7),
      Home: () => addDays(cursor, -cursor.getDay()),
      End: () => addDays(cursor, 6 - cursor.getDay()),
      PageUp: () => addMonths(cursor, event.shiftKey ? -12 : -1),
      PageDown: () => addMonths(cursor, event.shiftKey ? 12 : 1),
    };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    moveFocus.current = true;
    setCursor(clamp(move()));
  }

  const jump = (months: number) => setCursor(clamp(addMonths(cursor, months)));
  const title = `${MONTHS[cursor.getMonth()]} ${cursor.getFullYear()}`;

  return (
    <div ref={wrapRef} className={styles.wrap}>
      <input
        ref={inputRef}
        id={id}
        name={name}
        type="date"
        disabled={disabled}
        aria-invalid={!enhanced && invalid ? true : undefined}
        aria-describedby={enhanced ? undefined : describedBy}
        className={enhanced ? styles.native : undefined}
        tabIndex={enhanced ? -1 : undefined}
        aria-hidden={enhanced || undefined}
        onFocus={() => buttonRef.current?.focus()}
      />
      <label htmlFor={id} className={enhanced ? styles.native : undefined}>
        {label}
      </label>

      {enhanced ? (
        <>
          <button
            ref={buttonRef}
            type="button"
            className={styles.trigger}
            aria-label={`${label}: ${selected ? longDate(selected) : "Choose a date"}`}
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls={dialogId}
            data-invalid={invalid || undefined}
            aria-describedby={describedBy}
            disabled={disabled}
            onClick={() => (open ? setOpen(false) : show())}
          >
            <span className={styles.words}>
              <span className={styles.label}>{label}</span>
              <span className={styles.value} data-empty={selected ? undefined : true}>
                {selected ? shortDate(selected) : "Choose a date"}
              </span>
            </span>
            <span className={styles.badge} aria-hidden="true">
              <CalendarDays size={18} />
            </span>
          </button>

          {open ? (
            <div
              ref={dialogRef}
              id={dialogId}
              role="dialog"
              aria-label={`${label} calendar`}
              className={`${styles.popover} ${styles.calendar}`}
            >
              <div className={styles.calendarHead}>
                <button
                  type="button"
                  aria-label="Previous year"
                  disabled={atFirstMonth}
                  onClick={() => jump(-12)}
                >
                  <ChevronsLeft size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Previous month"
                  disabled={atFirstMonth}
                  onClick={() => jump(-1)}
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <p aria-live="polite">{title}</p>
                <button type="button" aria-label="Next month" onClick={() => jump(1)}>
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
                <button type="button" aria-label="Next year" onClick={() => jump(12)}>
                  <ChevronsRight size={18} aria-hidden="true" />
                </button>
              </div>

              <table ref={gridRef} role="grid" aria-label={title} onKeyDown={onGridKey}>
                <thead>
                  <tr>
                    {WEEKDAYS.map((day) => (
                      <th key={day} scope="col" abbr={day}>
                        {day.slice(0, 2)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {monthGrid(cursor.getFullYear(), cursor.getMonth()).map((week, w) => (
                    <tr key={w}>
                      {week.map((date, d) => {
                        if (!date) return <td key={d} />;
                        const iso = toIso(date);
                        return (
                          <td key={d} aria-selected={iso === value}>
                            <button
                              type="button"
                              className={styles.day}
                              aria-label={longDate(date)}
                              aria-current={iso === todayIso ? "date" : undefined}
                              data-selected={iso === value || undefined}
                              tabIndex={iso === toIso(cursor) ? 0 : -1}
                              disabled={iso < todayIso}
                              onClick={() => pick(iso)}
                            >
                              {date.getDate()}
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className={styles.calendarFoot}>
                <button type="button" onClick={() => pick("")}>
                  Clear
                </button>
                <button type="button" onClick={() => pick(todayIso)}>
                  Today
                </button>
              </div>
            </div>
          ) : null}
        </>
      ) : null}
    </div>
  );
}
