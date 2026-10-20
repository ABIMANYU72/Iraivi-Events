"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import type { NavItem } from "@/config/navigation";
import styles from "./MobileMenu.module.css";

export type MobileMenuProps = {
  items: NavItem[];
  openLabel: string;
  closeLabel: string;
  navLabel: string;
  callLabel: string;
  callHref: string;
  whatsappLabel: string;
  whatsappHref: string;
  backLink?: NavItem;
};

const FOCUSABLE = "a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])";

export function MobileMenu(props: MobileMenuProps) {
  const {
    items,
    openLabel,
    closeLabel,
    navLabel,
    callLabel,
    callHref,
    whatsappLabel,
    whatsappHref,
    backLink,
  } = props;
  // The menu counts as open only on the page it was opened on, so navigating closes it.
  const [openPath, setOpenPath] = useState<string | null>(null);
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

  return (
    <div className={styles.wrapper}>
      <button
        ref={toggleRef}
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? closeLabel : openLabel}
        onClick={() => (open ? close() : setOpen(true))}
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      {open ? (
        <div
          id={panelId}
          ref={panelRef}
          className={styles.panel}
          role="dialog"
          aria-modal="true"
          aria-label={navLabel}
          onKeyDown={onKeyDown}
        >
          <nav aria-label={navLabel}>
            <ul className={styles.list}>
              {items.map((item) => (
                <li key={item.href}>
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
              {backLink ? (
                <li>
                  <Link className={styles.link} href={backLink.href} onClick={() => setOpen(false)}>
                    {backLink.label}
                  </Link>
                </li>
              ) : null}
            </ul>
          </nav>
          <div className={styles.actions}>
            <Button href={callHref} variant="primary" fullWidth>
              {callLabel}
            </Button>
            <Button href={whatsappHref} variant="whatsapp" fullWidth>
              {whatsappLabel}
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
