"use client";

import { useEffect, useState } from "react";
import styles from "./TimeZoneBox.module.css";

const REGIONS = [
  { label: "USA (New York)", zone: "America/New_York" },
  { label: "UK (London)", zone: "Europe/London" },
  { label: "Gulf (Dubai)", zone: "Asia/Dubai" },
  { label: "Singapore", zone: "Asia/Singapore" },
  { label: "Australia (Sydney)", zone: "Australia/Sydney" },
] as const;

const INDIA = "Asia/Kolkata";

function clock(date: Date, zone: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    weekday: "short",
    timeZone: zone,
  }).format(date);
}

/** Offset of a zone from India, in minutes, on the given date (daylight saving included). */
function offsetFromIndia(date: Date, zone: string): number {
  const parts = (timeZone: string) => {
    const p = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hourCycle: "h23",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
    }).formatToParts(date);
    const get = (type: string) => Number(p.find((part) => part.type === type)?.value);
    return Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"));
  };
  return (parts(zone) - parts(INDIA)) / 60000;
}

function describe(minutes: number): string {
  if (minutes === 0) return "same time as India";
  const abs = Math.abs(minutes);
  const text = `${Math.floor(abs / 60)} h${abs % 60 ? ` ${abs % 60} min` : ""}`;
  return `${text} ${minutes < 0 ? "behind" : "ahead of"} India`;
}

/** Live times in the NRI regions beside Indian time. Shown after the page loads, so it is always current. */
export function TimeZoneBox() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    // Set after mount so the server render and first client render match.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className={styles.box} data-section="time-zones">
      <p className={styles.kicker}>Right now</p>
      <div className={styles.india}>
        <span>Thirukadaiyur (IST)</span>
        <strong>{now ? clock(now, INDIA) : "…"}</strong>
      </div>
      <ul className={styles.list}>
        {REGIONS.map((region) => (
          <li key={region.zone}>
            <span className={styles.region}>{region.label}</span>
            <strong>{now ? clock(now, region.zone) : "…"}</strong>
            <small>{now ? describe(offsetFromIndia(now, region.zone)) : ""}</small>
          </li>
        ))}
      </ul>
      <p className={styles.note}>
        Live clocks, including daylight saving. Always confirm a call in both IST and your local
        time.
      </p>
    </div>
  );
}
