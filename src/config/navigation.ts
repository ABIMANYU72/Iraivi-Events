import { zoneHref } from "@/lib/zoneHref";
import { features } from "./features";
import { milestone } from "./milestone";

export type NavItem = { label: string; href: string };
export type Zone = "main" | "milestone" | "weddings";

const navigation: Record<Zone, NavItem[]> = {
  main: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Our Works", href: "/ourworks" },
    { label: "About Us", href: "/aboutus" },
    { label: "Blog", href: "/blog" },
    { label: "FAQs", href: "/faqs" },
    { label: "Contact", href: "/contactus" },
  ],
  milestone: [
    { label: "Home", href: zoneHref("milestone", "/") },
    { label: "Services", href: zoneHref("milestone", "/services") },
    { label: "Our Works", href: zoneHref("milestone", "/ourworks") },
    { label: "About Us", href: zoneHref("milestone", "/aboutus") },
    { label: "Blog", href: zoneHref("milestone", "/blog") },
    { label: "FAQs", href: zoneHref("milestone", "/faqs") },
    { label: "Contact", href: zoneHref("milestone", "/contactus") },
  ],
  weddings: [
    { label: "Home", href: zoneHref("weddings", "/") },
    { label: "Services", href: zoneHref("weddings", "/services") },
    { label: "Our Works", href: zoneHref("weddings", "/ourworks") },
    { label: "About Us", href: zoneHref("weddings", "/aboutus") },
    { label: "Blog", href: zoneHref("weddings", "/blog") },
    { label: "FAQs", href: zoneHref("weddings", "/faqs") },
    { label: "Contact", href: zoneHref("weddings", "/contactus") },
  ],
};

/** The "Back to Iraivi Events" link shown in Zone 2 (and later zones). */
export const backLinks: Partial<Record<Zone, NavItem>> = {
  milestone: { label: "Back to Iraivi Events", href: "/" },
  weddings: { label: "Back to Iraivi Events", href: "/" },
};

/** Whether the blog is on for a zone: the global flag and the zone flag must both allow it. */
export function isBlogEnabled(zone: Zone, flags: { ENABLE_BLOG: boolean } = features): boolean {
  if (!flags.ENABLE_BLOG) return false;
  return zone === "milestone" ? milestone.ENABLE_BLOG : true;
}

/** Blog link is hidden when the blog is disabled. Flags are injectable for tests. */
export function getNavItems(
  zone: Zone = "main",
  flags: { ENABLE_BLOG: boolean } = features,
): NavItem[] {
  const blogOn = isBlogEnabled(zone, flags);
  return navigation[zone].filter((item) => blogOn || !item.href.endsWith("/blog"));
}
