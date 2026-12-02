"use client";

import { Check, ChevronDown, Heart, Sparkles, Users } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useEnhanced, useNativeValue, usePopover } from "./useFieldControl";
import styles from "./PickerField.module.css";

type SelectFieldProps = {
  id: string;
  name: string;
  label: string;
  placeholder: string;
  options: string[];
  required?: boolean;
  disabled?: boolean;
  invalid?: boolean;
  describedBy?: string;
};

/** "60th wedding (Shashtiabdapoorthi)" reads as a title with its traditional name underneath */
function splitOption(option: string): { title: string; detail?: string } {
  const match = /^(.*?)\s*\((.+)\)$/.exec(option);
  return match ? { title: match[1]!, detail: match[2] } : { title: option };
}

/** A small badge for each choice: the age for a milestone, otherwise an icon */
function OptionBadge({ option }: { option: string }) {
  const age = /^(\d{2})th\b/.exec(option);
  if (age) return <>{age[1]}</>;
  if (/wedding/i.test(option)) return <Heart size={18} />;
  if (/\d/.test(option)) return <Users size={18} />;
  return <Sparkles size={18} />;
}

/**
 * A drop-down list in the site's own design. The native select stays as the form's field (and is
 * all there is without JavaScript); this draws a combobox over it, following the WAI-ARIA
 * "select-only" pattern: arrows, Home, End, Enter, Escape and typing a first letter all work.
 */
export function SelectField(props: SelectFieldProps) {
  const { id, name, label, placeholder, options, required, disabled, invalid, describedBy } = props;
  const enhanced = useEnhanced();
  const selectRef = useRef<HTMLSelectElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [value, commit] = useNativeValue(selectRef);
  const { open, setOpen, wrapRef } = usePopover();
  const [current, setCurrent] = useState(0);
  const listId = `${id}-list`;

  useEffect(() => {
    if (!open) return;
    listRef.current?.children[current]?.scrollIntoView?.({ block: "nearest" });
  }, [open, current]);

  function show() {
    setCurrent(Math.max(0, options.indexOf(value)));
    setOpen(true);
  }

  function choose(index: number) {
    const option = options[index];
    if (option !== undefined) commit(option);
    setOpen(false);
    buttonRef.current?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const { key } = event;
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(key)) {
        event.preventDefault();
        show();
      }
      return;
    }
    const last = options.length - 1;
    const moves: Record<string, number> = {
      ArrowDown: Math.min(last, current + 1),
      ArrowUp: Math.max(0, current - 1),
      Home: 0,
      End: last,
    };
    if (key in moves) {
      event.preventDefault();
      setCurrent(moves[key]!);
    } else if (key === "Enter" || key === " ") {
      event.preventDefault();
      choose(current);
    } else if (key === "Escape") {
      event.preventDefault();
      setOpen(false);
    } else if (key === "Tab") {
      setOpen(false);
    } else if (key.length === 1) {
      const letter = key.toLowerCase();
      const order = options.map((_, i) => (current + 1 + i) % options.length);
      const found = order.find((i) => options[i]!.toLowerCase().startsWith(letter));
      if (found !== undefined) setCurrent(found);
    }
  }

  const chosen = value ? splitOption(value) : undefined;

  return (
    <div ref={wrapRef} className={styles.wrap}>
      <select
        ref={selectRef}
        id={id}
        name={name}
        defaultValue=""
        required={required}
        disabled={disabled}
        aria-invalid={!enhanced && invalid ? true : undefined}
        aria-describedby={enhanced ? undefined : describedBy}
        className={enhanced ? styles.native : undefined}
        tabIndex={enhanced ? -1 : undefined}
        aria-hidden={enhanced || undefined}
        // The form focuses the first field with an error: pass that on to what can be seen
        onFocus={() => buttonRef.current?.focus()}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <label htmlFor={id} className={enhanced ? styles.native : undefined}>
        {label}
      </label>

      {enhanced ? (
        <>
          <button
            ref={buttonRef}
            type="button"
            role="combobox"
            className={styles.trigger}
            aria-label={`${label}: ${value || placeholder}`}
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-controls={listId}
            aria-activedescendant={open ? `${listId}-${current}` : undefined}
            aria-required={required || undefined}
            aria-invalid={invalid ? true : undefined}
            aria-describedby={describedBy}
            disabled={disabled}
            onClick={() => (open ? setOpen(false) : show())}
            onKeyDown={onKeyDown}
          >
            <span className={styles.words}>
              <span className={styles.label}>{label}</span>
              <span className={styles.value} data-empty={chosen ? undefined : true}>
                {chosen?.title ?? placeholder}
              </span>
            </span>
            <span className={styles.badge} data-turn={open || undefined} aria-hidden="true">
              <ChevronDown size={18} />
            </span>
          </button>

          <ul
            ref={listRef}
            id={listId}
            role="listbox"
            aria-label={`${label} choices`}
            className={`${styles.popover} ${styles.list}`}
            hidden={!open}
          >
            {options.map((option, index) => {
              const { title, detail } = splitOption(option);
              return (
                // The keyboard works on the combobox, which points here with aria-activedescendant
                // eslint-disable-next-line jsx-a11y/click-events-have-key-events
                <li
                  key={option}
                  id={`${listId}-${index}`}
                  role="option"
                  aria-selected={option === value}
                  data-current={index === current || undefined}
                  className={styles.option}
                  // Keeps focus on the combobox while a choice is pressed
                  onPointerDown={(event) => event.preventDefault()}
                  onPointerMove={() => setCurrent(index)}
                  onClick={() => choose(index)}
                >
                  <span className={styles.optionBadge} aria-hidden="true">
                    <OptionBadge option={option} />
                  </span>
                  <span className={styles.optionWords}>
                    <span>{title}</span>
                    {detail ? <small>{detail}</small> : null}
                  </span>
                  <Check size={18} aria-hidden="true" className={styles.tick} />
                </li>
              );
            })}
          </ul>
        </>
      ) : null}
    </div>
  );
}
