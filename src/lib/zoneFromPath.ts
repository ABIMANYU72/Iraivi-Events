import { MILESTONE_BASE } from "@/config/milestone";
import { WEDDINGS_BASE } from "@/config/weddings";
import type { ZoneId } from "@/config/zones";

function startsWithBase(pathname: string, base: string): boolean {
  return pathname === base || pathname.startsWith(`${base}/`);
}

/** Which zone a route belongs to: Zone 2 and Zone 3 live under their base paths, the rest is Zone 1. */
export function zoneFromPathname(pathname: string): ZoneId {
  if (startsWithBase(pathname, MILESTONE_BASE)) return "milestone";
  if (startsWithBase(pathname, WEDDINGS_BASE)) return "weddings";
  return "main";
}
