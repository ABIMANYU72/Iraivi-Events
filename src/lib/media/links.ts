import { zoneHref, type HrefZone } from "@/lib/zoneHref";
import type { MediaZone } from "./schemas";

/** The Gallery page of a zone. There are no album pages; each service is an anchor on it. */
export function galleryHref(zone: HrefZone): string {
  return zoneHref(zone, "/gallery");
}

/** Zone 1's Gallery has a group per zone; these are their anchors. */
export const GROUP_IDS: Record<MediaZone, string> = {
  milestone: "milestone-weddings",
  weddings: "weddings",
};

/** The id of a service section: plain in its own zone's Gallery, with the zone on Zone 1's. */
export function serviceAnchor(serviceId: string, zone: MediaZone, onMain: boolean): string {
  return onMain ? `${serviceId}-${zone}` : serviceId;
}

/** The case study page of a project. */
export function projectHref(zone: MediaZone, workSlug: string): string {
  return zoneHref(zone, `/ourworks/${workSlug}`);
}

/** The Testimonials page of a zone, optionally at one card: /testimonials#<id> */
export function testimonialsHref(zone: HrefZone, id?: string): string {
  const base = zoneHref(zone, "/testimonials");
  return id ? `${base}#${id}` : base;
}

/** Appends the non-empty, non-"all" params as a query string. */
export function withQuery(path: string, params: Record<string, string>): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value && value !== "all") search.set(key, value);
  }
  const query = search.toString();
  return query ? `${path}?${query}` : path;
}

/** "2026-03" becomes "Mar 2026"; anything else gives undefined. */
export function formatMonth(value: string | undefined): string | undefined {
  const match = value?.match(/^(\d{4})-(\d{2})$/);
  if (!match) return undefined;
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, 1));
  return new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" }).format(
    date,
  );
}
