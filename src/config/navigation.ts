import { zoneHref } from "@/lib/zoneHref";
import { features } from "./features";
import { milestone } from "./milestone";

export type NavItem = { label: string; href: string };
export type Zone = "main" | "milestone" | "weddings";

const navigation: Record<Zone, NavItem[]> = {
  main: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/ourworks" },
    { label: "About Us", href: "/aboutus" },
    { label: "Blog", href: "/blog" },
    { label: "FAQs", href: "/faqs" },
    { label: "Contact", href: "/contactus" },
  ],
  milestone: [
    { label: "Home", href: zoneHref("milestone", "/") },
    { label: "Services", href: zoneHref("milestone", "/services") },
    { label: "Projects", href: zoneHref("milestone", "/ourworks") },
    { label: "About Us", href: zoneHref("milestone", "/aboutus") },
    { label: "Blog", href: zoneHref("milestone", "/blog") },
    { label: "FAQs", href: zoneHref("milestone", "/faqs") },
    { label: "Contact", href: zoneHref("milestone", "/contactus") },
  ],
  weddings: [
    { label: "Home", href: zoneHref("weddings", "/") },
    { label: "Services", href: zoneHref("weddings", "/services") },
    { label: "Projects", href: zoneHref("weddings", "/ourworks") },
    { label: "About Us", href: zoneHref("weddings", "/aboutus") },
    { label: "Blog", href: zoneHref("weddings", "/blog") },
    { label: "FAQs", href: zoneHref("weddings", "/faqs") },
    { label: "Contact", href: zoneHref("weddings", "/contactus") },
  ],
};

/** Navbar order for every zone: Home, About, Services, Projects, Blog, FAQs (Contact lives in the footer). */
const NAVBAR_PATHS: Array<{ label: string; path: string }> = [
  { label: "Home", path: "/" },
  { label: "About", path: "/aboutus" },
  { label: "Services", path: "/services" },
  { label: "Projects", path: "/ourworks" },
  { label: "Blog", path: "/blog" },
  { label: "FAQs", path: "/faqs" },
];

/** The zone's Contact page, whose form has the id "enquiry". */
export function contactHref(zone: Zone = "main"): string {
  return zoneHref(zone, "/contactus");
}

/** Where every "Send an Enquiry" and "Book a Free Enquiry Call" button goes. */
export function enquiryHref(zone: Zone = "main"): string {
  return `${contactHref(zone)}#enquiry`;
}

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

/** The links of the top navbar and the mobile menu. The blog link is hidden when the blog is off. */
export function getNavbarItems(
  zone: Zone = "main",
  flags: { ENABLE_BLOG: boolean } = features,
): NavItem[] {
  const blogOn = isBlogEnabled(zone, flags);
  return NAVBAR_PATHS.filter((item) => blogOn || item.path !== "/blog").map((item) => ({
    label: item.label,
    href: zoneHref(zone, item.path),
  }));
}

/** The footer's COMPANY and RESOURCES columns. Blog is hidden when the blog is off. */
export function getFooterLinks(
  zone: Zone = "main",
  flags: { ENABLE_BLOG: boolean } = features,
): { company: NavItem[]; resources: NavItem[] } {
  const link = (label: string, path: string): NavItem => ({ label, href: zoneHref(zone, path) });
  const back = backLinks[zone];
  return {
    company: [
      link("Home", "/"),
      link("About Us", "/aboutus"),
      link("Services", "/services"),
      link("Projects", "/ourworks"),
      link("Contact", "/contactus"),
    ],
    resources: [
      ...(isBlogEnabled(zone, flags) ? [link("Blog", "/blog")] : []),
      link("FAQs", "/faqs"),
      ...(back ? [back] : []),
    ],
  };
}
