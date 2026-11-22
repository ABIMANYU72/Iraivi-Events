import { MILESTONE_BASE } from "@/config/milestone";
import { WEDDINGS_BASE } from "@/config/weddings";

export type HrefZone = "main" | "milestone" | "weddings";

const BASES: Record<HrefZone, string> = {
  main: "",
  milestone: MILESTONE_BASE,
  weddings: WEDDINGS_BASE,
};

/**
 * Builds an internal link inside a zone, so components never hardcode a base path.
 * `path` may include a query string and hash, for example "/services#sathabhishekam".
 * An empty path or "/" gives the zone home.
 */
export function zoneHref(zone: HrefZone, path: string = "/"): string {
  const base = BASES[zone];
  if (path === "" || path === "/") return base || "/";
  const normalised =
    path.startsWith("/") || path.startsWith("#") || path.startsWith("?") ? path : `/${path}`;
  if (normalised.startsWith("#") || normalised.startsWith("?"))
    return `${base || "/"}${normalised}`;
  return `${base}${normalised}`;
}
