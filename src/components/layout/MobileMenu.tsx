"use client";

import { ArrowRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { Button } from "@/components/ui/Button";
import { GoldButton } from "@/components/ui/GoldButton";
import { ZoneLogoMark, type ZoneLogo } from "@/components/ui/ZoneLogoMark";
import { site } from "@/config/site";
import type { NavItem } from "@/config/navigation";
import styles from "./MobileMenu.module.css";

export type MobileMenuProps = {
  items: NavItem[];
  openLabel: string;
  closeLabel: string;
  navLabel: string;
  callLabel: string;
  callHref: string;
  /** "Send an Enquiry" is the primary button; "Call us" is the secondary one */
  enquiryLabel: string;
  enquiryHref: string;
  /** Shown as a full-width golden button at the bottom of the sheet */
  backLink?: NavItem;
  /** Heading and links of the other zones, shown as cards at the bottom of the sheet */
  zoneHeading?: string;
  zoneLinks?: NavItem[];
  /** When set, the sheet opens with this logo and the wordmark, linking to the zone home */
  zoneLogo?: ZoneLogo;
};

const FOCUSABLE = "a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])";

/**
 * Full-height sheet from the right: large serif links that stagger in, the other zones as cards,
 * and the Call and WhatsApp buttons. A dimmed backdrop fades in behind it. Focus is trapped in
 * the sheet, Escape closes it, and the page behind does not scroll.
 */
export function MobileMenu(props: MobileMenuProps) {
  const {
    items,
    openLabel,
    closeLabel,
    navLabel,
    callLabel,
    callHref,
    enquiryLabel,
    enquiryHref,
    backLink,
    zoneHeading,
    zoneLinks = [],
    zoneLogo,
  } = props;
  // The menu counts as open only on the page it was opened on, so navigating closes it.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [topInset, setTopInset] = useState(72);
  const panelId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const open = openPath === pathname;
  const setOpen = useCallback((value: boolean) => setOpenPath(value ? pathname : null), [pathname]);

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
                      aria-current={pathname === item.href ? "page" : undefined}
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            {zoneLinks.length > 0 ? (
              <section className={styles.zones} aria-label={zoneHeading}>
                {zoneHeading ? <p className={styles.zonesHeading}>{zoneHeading}</p> : null}
                <ul className={styles.zoneList}>
                  {zoneLinks.map((zone) => (
                    <li key={zone.href}>
                      <Link
                        className={`card-surface ${styles.zoneCard}`}
                        href={zone.href}
                        onClick={() => setOpen(false)}
                      >
                        <span>{zone.label}</span>
                        <ArrowRight aria-hidden="true" size={18} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
            <div className={styles.actions}>
              <Button
                href={enquiryHref}
                variant="primary"
                fullWidth
                data-cta="send-enquiry"
                onClick={() => setOpen(false)}
              >
                {enquiryLabel}
              </Button>
              <Button href={callHref} variant="secondary" fullWidth data-cta="call">
                {callLabel}
              </Button>
            </div>
            {backLink ? (
              <GoldButton
                label={backLink.label}
                href={backLink.href}
                fullWidth
                onClick={() => setOpen(false)}
              />
            ) : null}
          </div>
        </>
      ) : null}
    </div>
  );
}
