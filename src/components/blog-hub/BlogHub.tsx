"use client";

import { ArrowUpRight, Search, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useMemo, useState } from "react";
import styles from "./BlogHub.module.css";

export type HubPost = {
  href: string;
  title: string;
  description: string;
  dateLabel: string;
  isoDate: string;
  readingLabel: string;
  zone: "milestone" | "weddings";
  zoneLabel: string;
  category: string;
};

type Props = {
  posts: HubPost[];
  zoneLabels: { milestone: string; weddings: string };
  searchLabel: string;
  searchPlaceholder: string;
  noResults: string;
};

type ZoneFilter = "all" | "milestone" | "weddings";

/** Search, a zone switch and topic chips over every guide, shown as ticket-style cards. */
export function BlogHub({ posts, zoneLabels, searchLabel, searchPlaceholder, noResults }: Props) {
  const [zone, setZone] = useState<ZoneFilter>("all");
  const [topic, setTopic] = useState("All topics");
  const [query, setQuery] = useState("");
  const uid = useId();

  const inZone = useMemo(
    () => posts.filter((post) => zone === "all" || post.zone === zone),
    [posts, zone],
  );
  const topics = useMemo(() => {
    const counts = new Map<string, number>();
    for (const post of inZone) counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
    return ["All topics", ...[...counts.keys()].sort()].map((name) => ({
      name,
      count: name === "All topics" ? inZone.length : (counts.get(name) ?? 0),
    }));
  }, [inZone]);

  const needle = query.trim().toLowerCase();
  const visible = inZone.filter((post) => {
    if (topic !== "All topics" && post.category !== topic) return false;
    if (!needle) return true;
    return `${post.title} ${post.description} ${post.category} ${post.zoneLabel}`
      .toLowerCase()
      .includes(needle);
  });

  const zoneButtons: Array<{ id: ZoneFilter; label: string; count: number }> = [
    { id: "all", label: "All guides", count: posts.length },
    {
      id: "milestone",
      label: zoneLabels.milestone,
      count: posts.filter((p) => p.zone === "milestone").length,
    },
    {
      id: "weddings",
      label: zoneLabels.weddings,
      count: posts.filter((p) => p.zone === "weddings").length,
    },
  ];

  // The "Browse" links in the hero point at #zone-milestone / #zone-weddings.
  useEffect(() => {
    const apply = () => {
      const match = /^#zone-(milestone|weddings)$/.exec(window.location.hash);
      if (!match) return;
      setZone(match[1] as ZoneFilter);
      setTopic("All topics");
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.getElementById("guides")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  function pickZone(next: ZoneFilter) {
    setZone(next);
    setTopic("All topics");
  }

  return (
    <div className={styles.hub} id="guides" data-section="z1.blog.list">
      <div className={styles.controls}>
        <div className={styles.search}>
          <label htmlFor={`${uid}-q`}>{searchLabel}</label>
          <div className={styles.searchField}>
            <Search aria-hidden="true" size={20} />
            <input
              id={`${uid}-q`}
              type="search"
              value={query}
              placeholder={searchPlaceholder}
              onChange={(event) => setQuery(event.target.value)}
              autoComplete="off"
            />
            {query ? (
              <button type="button" aria-label="Clear search" onClick={() => setQuery("")}>
                <X aria-hidden="true" size={18} />
              </button>
            ) : null}
          </div>
        </div>
        <div role="group" aria-label="Show guides for" className={styles.zones}>
          {zoneButtons.map((button) => (
            <button
              key={button.id}
              type="button"
              aria-pressed={zone === button.id}
              onClick={() => pickZone(button.id)}
              data-zone-button={button.id}
            >
              {button.label}
              <span>{button.count}</span>
            </button>
          ))}
        </div>
        <div role="group" aria-label="Filter by topic" className={styles.topics}>
          {topics.map((item) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={topic === item.name}
              onClick={() => setTopic(item.name)}
            >
              {item.name}
              <span>{item.count}</span>
            </button>
          ))}
        </div>
        <p className={styles.status} aria-live="polite">
          Showing <strong>{visible.length}</strong> of {posts.length} guides
        </p>
      </div>

      {visible.length > 0 ? (
        <ul className={styles.grid}>
          {visible.map((post, index) => (
            <li key={post.href} style={{ animationDelay: `${Math.min(index, 8) * 50}ms` }}>
              <article
                className={styles.card}
                data-card={post.zone}
                {...(post.zone === "weddings" ? { "data-zone": "weddings" } : {})}
              >
                <span className={styles.spine} aria-hidden="true">
                  {post.zoneLabel}
                </span>
                <div className={styles.cardBody}>
                  <p className={styles.cardKicker}>
                    <span className={styles.zoneDot} aria-hidden="true" />
                    <span className={styles.srOnly}>{post.zoneLabel}: </span>
                    {post.category}
                  </p>
                  <h3>
                    <Link href={post.href}>{post.title}</Link>
                  </h3>
                  <p className={styles.cardDesc}>{post.description}</p>
                  <p className={styles.cardMeta}>
                    <time dateTime={post.isoDate}>{post.dateLabel}</time>
                    <span aria-hidden="true"> · </span>
                    {post.readingLabel}
                    <ArrowUpRight aria-hidden="true" size={20} className={styles.arrow} />
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      ) : (
        <p className={styles.empty}>{noResults}</p>
      )}
    </div>
  );
}
