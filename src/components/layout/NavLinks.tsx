"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import type { NavItem } from "@/config/navigation";
import styles from "./Navbar.module.css";

type NavLinksProps = { items: NavItem[]; label: string };

function trim(path: string): string {
  return path.length > 1 ? path.replace(/\/+$/, "") : path;
}

/** The first item is the zone home and matches exactly; the others also match their sub pages. */
export function isActive(href: string, pathname: string, homeHref: string): boolean {
  const here = trim(pathname);
  const target = trim(href.split(/[?#]/)[0] ?? href);
  if (here === target) return true;
  return target !== trim(homeHref) && here.startsWith(`${target}/`);
}

/**
 * Desktop navigation. The gold underline of the current page is a single element that slides to
 * the active link. It is measured from the link itself (relative to the list, minus the link's own
 * padding, so it is exactly the text's width with the same inset on both sides) and measured again
 * when the web font has loaded, when any link changes size (a font swap, a resize) and when the bar
 * shrinks on scroll. Without JavaScript the active link keeps a plain underline of the same width.
 */
export function NavLinks({ items, label }: NavLinksProps) {
  const pathname = usePathname();
  const listRef = useRef<HTMLUListElement>(null);
  const homeHref = items[0]?.href ?? "/";

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const place = () => {
      const active = list.querySelector<HTMLElement>("a[aria-current='page']");
      if (!active) {
        list.removeAttribute("data-indicator");
        return;
      }
      const listBox = list.getBoundingClientRect();
      const linkBox = active.getBoundingClientRect();
      const text = active.querySelector<HTMLElement>("[data-label]")?.getBoundingClientRect();
      const style = getComputedStyle(active);
      const padLeft = parseFloat(style.paddingLeft) || 0;
      const padRight = parseFloat(style.paddingRight) || 0;
      list.style.setProperty("--ind-x", `${linkBox.left - listBox.left + padLeft}px`);
      list.style.setProperty("--ind-w", `${Math.max(0, linkBox.width - padLeft - padRight)}px`);
      // 6px under the glyphs (the text box ends 3px below them)
      list.style.setProperty(
        "--ind-y",
        `${(text?.bottom ?? linkBox.bottom - 8) - listBox.top + 3}px`,
      );
      list.setAttribute("data-indicator", "true");
    };
    place();

    let cancelled = false;
    // Once the web font is in, the links have their final widths: measure again, and only then let
    // the underline animate (so it never slides in from a wrong first position)
    void document.fonts?.ready.then(() => {
      if (cancelled) return;
      place();
      list.dataset.ready = "true";
    });
    if (!document.fonts) list.dataset.ready = "true";

    const cleanups: Array<() => void> = [() => (cancelled = true)];
    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(place);
      observer.observe(list);
      list.querySelectorAll("a").forEach((link) => observer.observe(link));
      cleanups.push(() => observer.disconnect());
    }
    const header = list.closest("header");
    if (header && typeof MutationObserver !== "undefined") {
      const mutations = new MutationObserver(place);
      mutations.observe(header, { attributes: true, attributeFilter: ["data-scrolled"] });
      cleanups.push(() => mutations.disconnect());
    }
    window.addEventListener("resize", place);
    cleanups.push(() => window.removeEventListener("resize", place));
    return () => cleanups.forEach((cleanup) => cleanup());
  }, [pathname]);

  return (
    <nav aria-label={label} className={styles.desktopNav}>
      <ul ref={listRef} className={styles.list}>
        {items.map((item) => (
          <li key={item.href}>
            <Link
              className={styles.link}
              href={item.href}
              aria-current={isActive(item.href, pathname, homeHref) ? "page" : undefined}
            >
              <span className={styles.label} data-label="">
                {item.label}
              </span>
            </Link>
          </li>
        ))}
        <li className={styles.indicator} aria-hidden="true" role="presentation" />
      </ul>
    </nav>
  );
}
