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
  const target = trim(href);
  if (here === target) return true;
  return target !== trim(homeHref) && here.startsWith(`${target}/`);
}

/**
 * Desktop navigation. The gold underline is a single element that slides to the active link, so
 * it travels between items as you move around the zone. Without JavaScript the active link
 * keeps a plain underline.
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
      list.style.setProperty("--ind-x", `${active.offsetLeft}px`);
      list.style.setProperty("--ind-w", String(active.offsetWidth));
      list.setAttribute("data-indicator", "true");
    };
    place();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(place);
    observer.observe(list);
    return () => observer.disconnect();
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
              {item.label}
            </Link>
          </li>
        ))}
        <li className={styles.indicator} aria-hidden="true" role="presentation" />
      </ul>
    </nav>
  );
}
