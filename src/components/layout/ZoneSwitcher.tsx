"use client";

import { ChevronDown } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { zoneSwitcherCopy, zones } from "@/config/zones";
import type { ZoneId } from "@/config/zones";
import { zoneFromPathname } from "@/lib/zoneFromPath";
import { announceOverlay, closeOnOtherOverlay } from "./overlayBus";
import { ZoneRow } from "./ZoneRow";
import styles from "./ZoneSwitcher.module.css";

const OVERLAY_ID = "zone-switcher";
const PULSE_KEY = "zone-switcher-pulsed";

/**
 * The zone switcher: a small golden chevron button right after the logo that opens a card with
 * the three sites. It is a disclosure (a button with aria-expanded and a panel of three links),
 * not a menu. Esc closes it and returns focus to the button; a click outside, Tab out, opening
 * another overlay or changing page closes it; Up and Down move between the links. The current
 * site is found from the route and marked "You are here". Desktop only: the mobile menu has its
 * own "Switch site" section.
 */
export function ZoneSwitcher({ zone }: { zone?: ZoneId }) {
  const pathname = usePathname();
  const current = zone ?? zoneFromPathname(pathname);
  const panelId = useId();
  const headingId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const chipRef = useRef<HTMLSpanElement>(null);
  // Open only on the page it was opened on, so navigating closes it
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  const close = useCallback(() => setOpenPath(null), []);

  function toggle() {
    if (open) {
      close();
      return;
    }
    announceOverlay(OVERLAY_ID);
    setOpenPath(pathname);
  }

  // Another overlay (the mobile menu) opened: close
  useEffect(() => closeOnOtherOverlay(OVERLAY_ID, close), [close]);

  // A click outside closes it
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) close();
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open, close]);

  // One soft ring pulse on the chevron, once per browser session, after 1.5 seconds
  useEffect(() => {
    let timer: number | undefined;
    try {
      if (window.sessionStorage.getItem(PULSE_KEY) === "1") return;
      timer = window.setTimeout(() => {
        const chip = chipRef.current;
        // Hidden below the desktop breakpoint: do not use up the pulse
        if (!chip || chip.offsetParent === null) return;
        chip.dataset.pulse = "true";
        try {
          window.sessionStorage.setItem(PULSE_KEY, "1");
        } catch {
          /* the pulse may repeat on the next page */
        }
      }, 1500);
    } catch {
      /* no sessionStorage: no pulse */
    }
    return () => window.clearTimeout(timer);
  }, []);

  // Keys and focus, on the switcher as a whole: Esc closes and returns focus to the button, Up and
  // Down move between the links, and Tab out of the switcher closes it. Plain listeners, because
  // the wrapper is not an interactive element itself.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !open) return;
    const links = () =>
      Array.from(root.querySelectorAll<HTMLAnchorElement>(`#${CSS.escape(panelId)} a`));
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        close();
        buttonRef.current?.focus();
        return;
      }
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      event.preventDefault();
      const items = links();
      if (items.length === 0) return;
      const index = items.indexOf(document.activeElement as HTMLAnchorElement);
      const step = event.key === "ArrowDown" ? 1 : -1;
      const next =
        index === -1
          ? step === 1
            ? 0
            : items.length - 1
          : (index + step + items.length) % items.length;
      items[next]?.focus();
    };
    const onFocusOut = (event: FocusEvent) => {
      if (!root.contains(event.relatedTarget as Node | null)) close();
    };
    root.addEventListener("keydown", onKeyDown);
    root.addEventListener("focusout", onFocusOut);
    return () => {
      root.removeEventListener("keydown", onKeyDown);
      root.removeEventListener("focusout", onFocusOut);
    };
  }, [open, close, panelId]);

  return (
    <div ref={rootRef} className={styles.root}>
      <button
        ref={buttonRef}
        type="button"
        className={styles.button}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={zoneSwitcherCopy.buttonLabel}
        onClick={toggle}
      >
        <span ref={chipRef} className={styles.chip}>
          <ChevronDown aria-hidden="true" size={18} strokeWidth={2.6} className={styles.chevron} />
        </span>
      </button>
      <div id={panelId} className={styles.panel} data-open={open ? "true" : "false"} hidden={!open}>
        <p id={headingId} className={styles.heading}>
          {zoneSwitcherCopy.heading}
        </p>
        <ul className={styles.list} aria-labelledby={headingId}>
          {zones.map((zone, index) => (
            <li key={zone.id} style={{ "--i": index } as CSSProperties}>
              <ZoneRow
                zone={zone}
                current={zone.id === current}
                variant="panel"
                onNavigate={close}
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
