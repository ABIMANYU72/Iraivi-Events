"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { pickActive } from "@/lib/gallery/scrollSpy";
import styles from "./GalleryNav.module.css";

export type GalleryNavLink = { id: string; label: string };

export type GalleryNavGroup = {
  /** The group's anchor (Zone 1), or undefined for a page with a single group of services */
  id?: string;
  items: GalleryNavLink[];
};

type GalleryNavProps = {
  label: string;
  /** Section ID from docs/Content.md, for example "z2.gallery.nav" */
  section: string;
  /** Zone 1: the group anchors shown above the service pills ("Milestone Weddings", "Weddings") */
  groupLinks?: GalleryNavLink[];
  /** The services, per group; only the group in view shows its pills */
  groups: GalleryNavGroup[];
};

type Underline = { left: number; width: number };

/**
 * A section counts as the current one once its top has passed this line: a third of the way down
 * the window, and never above the sticky bars (which, with Zone 1's second row, reach about 10.5rem).
 */
const SPY_MIN_REM = 13;
const SPY_VIEWPORT_SHARE = 0.35;

type NavRowProps = {
  items: GalleryNavLink[];
  active: string;
  underline: Underline | null;
  listRef: React.RefObject<HTMLUListElement | null>;
  onPick: (id: string) => void;
  row: "groups" | "services";
};

function NavRow({ items, active, underline, listRef, onPick, row }: NavRowProps) {
  return (
    <ul ref={listRef} className={styles.list} data-row={row}>
      {items.map((item) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            data-target={item.id}
            className={styles.link}
            aria-current={item.id === active ? "location" : undefined}
            onClick={() => onPick(item.id)}
          >
            {item.label}
          </a>
        </li>
      ))}
      {underline ? (
        <li
          aria-hidden="true"
          className={styles.underline}
          style={{ transform: `translateX(${underline.left}px)`, width: underline.width }}
        />
      ) : null}
    </ul>
  );
}

/**
 * A sticky in-page navigation: a pill per service that highlights the section in view (scroll-spy)
 * with a gold underline that slides between them; the row scrolls sideways on phones. Zone 1 adds
 * a first row with the two group anchors, and its second row shows the services of the group
 * being read.
 */
export function GalleryNav({ label, section, groupLinks, groups }: GalleryNavProps) {
  const serviceIds = groups.flatMap((group) => group.items.map((item) => item.id));
  const groupIds = (groupLinks ?? []).map((link) => link.id);
  const [activeService, setActiveService] = useState(serviceIds[0] ?? "");
  const [activeGroup, setActiveGroup] = useState(groupIds[0] ?? "");
  const [serviceUnderline, setServiceUnderline] = useState<Underline | null>(null);
  const [groupUnderline, setGroupUnderline] = useState<Underline | null>(null);
  const serviceList = useRef<HTMLUListElement>(null);
  const groupList = useRef<HTMLUListElement>(null);

  // The group whose services are listed: the one in view
  const shownGroup =
    groups.length === 1
      ? groups[0]
      : (groups.find((group) => group.id === activeGroup) ?? groups[0]);

  const serviceKey = serviceIds.join("|");
  const groupKey = groupIds.join("|");

  // Scroll-spy: one passive listener, at most one measurement per frame
  useEffect(() => {
    const services = serviceKey ? serviceKey.split("|") : [];
    const groupAnchors = groupKey ? groupKey.split("|") : [];
    let frame = 0;
    const measure = () => {
      frame = 0;
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
      const line = Math.max(SPY_MIN_REM * rem, window.innerHeight * SPY_VIEWPORT_SHARE);
      const read = (ids: string[]) =>
        ids.flatMap((id) => {
          const node = document.getElementById(id);
          return node ? [{ id, top: node.getBoundingClientRect().top }] : [];
        });
      const service = pickActive(read(services), line);
      if (service) setActiveService(service);
      if (groupAnchors.length > 0) {
        const group = pickActive(read(groupAnchors), line);
        if (group) setActiveGroup(group);
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [serviceKey, groupKey]);

  // Slide the underline under the active pill and keep that pill in view in a scrolling row
  useLayoutEffect(() => {
    const place = (
      list: HTMLUListElement | null,
      id: string,
      set: (underline: Underline | null) => void,
    ) => {
      const link = list?.querySelector<HTMLElement>(`[data-target="${CSS.escape(id)}"]`);
      if (!list || !link) {
        set(null);
        return;
      }
      set({ left: link.offsetLeft, width: link.offsetWidth });
      const outside =
        link.offsetLeft < list.scrollLeft ||
        link.offsetLeft + link.offsetWidth > list.scrollLeft + list.clientWidth;
      if (outside) {
        list.scrollTo({
          left: link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2,
          behavior: "auto",
        });
      }
    };
    place(serviceList.current, activeService, setServiceUnderline);
    place(groupList.current, activeGroup, setGroupUnderline);
  }, [activeService, activeGroup, shownGroup]);

  return (
    <nav
      aria-label={label}
      className={styles.nav}
      data-section={section}
      data-rows={groupLinks ? 2 : 1}
    >
      {groupLinks && groupLinks.length > 0 ? (
        <NavRow
          items={groupLinks}
          active={activeGroup}
          underline={groupUnderline}
          listRef={groupList}
          onPick={setActiveGroup}
          row="groups"
        />
      ) : null}
      <NavRow
        items={shownGroup?.items ?? []}
        active={activeService}
        underline={serviceUnderline}
        listRef={serviceList}
        onPick={setActiveService}
        row="services"
      />
    </nav>
  );
}
