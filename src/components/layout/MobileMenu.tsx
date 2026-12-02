"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { Button } from "@/components/ui/Button";
import { ZoneLogoMark, type ZoneLogo } from "@/components/ui/ZoneLogoMark";
import { site } from "@/config/site";
import type { NavItem } from "@/config/navigation";
import { zoneSwitcherCopy, zones } from "@/config/zones";
import type { ZoneId } from "@/config/zones";
import { zoneFromPathname } from "@/lib/zoneFromPath";
import { announceOverlay, closeOnOtherOverlay } from "./overlayBus";
import { ZoneRow } from "./ZoneRow";
import styles from "./MobileMenu.module.css";

export type MobileMenuProps = {
  zone?: ZoneId;
  items: NavItem[];
  openLabel: string;
  closeLabel: string;
  navLabel: string;
  callLabel: string;
  callHref: string;
  /** When set, the sheet opens with this logo and the wordmark, linking to the zone home */
  zoneLogo?: ZoneLogo;
};

const FOCUSABLE = "a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])";

/**
 * Full-height sheet from the right: large serif links that stagger in, a "Switch site" section
 * with the three sites as full-width cards, and the Call button. A dimmed backdrop fades in behind it. Focus is trapped in
 * the sheet, Escape closes it, and the page behind does not scroll.
 */
export function MobileMenu(props: MobileMenuProps) {
  const { items, openLabel, closeLabel, navLabel, callLabel, callHref, zoneLogo } = props;
  // The menu counts as open only on the page it was opened on, so navigating closes it.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [topInset, setTopInset] = useState(72);
  const panelId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const open = openPath === pathname;
  const currentZone = props.zone ?? zoneFromPathname(pathname);
  const setOpen = useCallback((value: boolean) => setOpenPath(value ? pathname : null), [pathname]);

  // Another overlay (the zone switcher) opened: close
  useEffect(() => closeOnOtherOverlay("mobile-menu", () => setOpenPath(null)), []);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, [setOpen]);

  function toggle() {
    if (open) {
      close();
      return;
    }
    // Start the sheet's content below the header, wherever the announcement bar has left it
    const header = toggleRef.current?.closest("header");
    if (header) setTopInset(Math.max(0, Math.round(header.getBoundingClientRect().bottom)));
    announceOverlay("mobile-menu");
    setOpen(true);
  }

  // Lock scroll and move focus into the panel while open
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.stopPropagation();
      close();
      return;
    }
    if (event.key !== "Tab" || !panelRef.current) return;
    const focusable = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (!first || !last) return;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  const rows = items;

  return (
    <div className={styles.wrapper} data-menu="">
      <button
        ref={toggleRef}
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? closeLabel : openLabel}
        onClick={toggle}
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      {open ? (
        <>
          <button
            type="button"
            className={styles.backdrop}
            tabIndex={-1}
            aria-hidden="true"
            onClick={close}
          />
          <div
            id={panelId}
            ref={panelRef}
            className={styles.panel}
            style={{ paddingTop: `${topInset + 16}px` }}
            role="dialog"
            aria-modal="true"
            aria-label={navLabel}
            onKeyDown={onKeyDown}
          >
            {zoneLogo ? (
              <Link
                className={styles.brand}
                href={zoneLogo.href}
                aria-label={zoneLogo.label}
                onClick={() => setOpen(false)}
              >
                <ZoneLogoMark logo={zoneLogo} size="menu" />
                <span>{site.name}</span>
              </Link>
            ) : null}
            <nav aria-label={navLabel}>
              <ul className={styles.list}>
                {rows.map((item, index) => (
                  <li key={item.href} style={{ "--i": index } as CSSProperties}>
                    <Link
                      className={styles.link}
                      href={item.href}
                      aria-current={pathname === item.href.split("?")[0] ? "page" : undefined}
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <section className={styles.zones} aria-labelledby={`${panelId}-switch`}>
              <p id={`${panelId}-switch`} className={styles.zonesHeading}>
                {zoneSwitcherCopy.mobileHeading}
              </p>
              <ul className={styles.zoneList}>
                {zones.map((zone, index) => (
                  <li key={zone.id}>
                    <ZoneRow
                      zone={zone}
                      current={zone.id === currentZone}
                      variant="card"
                      index={index}
                      onNavigate={() => setOpen(false)}
                    />
                  </li>
                ))}
              </ul>
            </section>
            <div className={styles.actions}>
              <Button href={callHref} variant="primary" fullWidth data-cta="call">
                {callLabel}
              </Button>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
