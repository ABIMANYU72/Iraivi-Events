import { zoneHref } from "@/lib/zoneHref";
import { features } from "./features";
import { milestone } from "./milestone";

export type NavItem = { label: string; href: string };
export type Zone = "main" | "milestone" | "weddings";

const navigation: Record<Zone, NavItem[]> = {
  main: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Celebrations", href: "/ourworks" },
    { label: "About Us", href: "/aboutus" },
    { label: "Blog", href: "/blog" },
    { label: "FAQs", href: "/faqs" },
    { label: "Contact", href: "/contactus" },
  ],
  milestone: [
    { label: "Home", href: zoneHref("milestone", "/") },
    { label: "Services", href: zoneHref("milestone", "/services") },
    { label: "Celebrations", href: zoneHref("milestone", "/ourworks") },
    { label: "About Us", href: "/aboutus?from=milestone" },
    { label: "Blog", href: zoneHref("milestone", "/blog") },
    { label: "FAQs", href: zoneHref("milestone", "/faqs") },
    { label: "Contact", href: "/contactus?from=milestone" },
  ],
  weddings: [
    { label: "Home", href: zoneHref("weddings", "/") },
    { label: "Services", href: zoneHref("weddings", "/services") },
    { label: "Celebrations", href: zoneHref("weddings", "/ourworks") },
    { label: "About Us", href: "/aboutus?from=weddings" },
    { label: "Blog", href: zoneHref("weddings", "/blog") },
    { label: "FAQs", href: zoneHref("weddings", "/faqs") },
    { label: "Contact", href: "/contactus?from=weddings" },
  ],
};

/**
 * Navbar order for every zone: Home, About, Services, Celebrations, Gallery, Testimonials, Contact,
 * Blog, FAQs. `flag` hides a link while that feature is off.
 */
const NAVBAR_PATHS: Array<{
  label: string;
  path: string;
  flag?: "ENABLE_BLOG" | "ENABLE_GALLERY" | "ENABLE_TESTIMONIALS";
}> = [
  { label: "Home", path: "/" },
  { label: "About", path: "/aboutus" },
  { label: "Services", path: "/services" },
  { label: "Celebrations", path: "/ourworks" },
  { label: "Gallery", path: "/gallery", flag: "ENABLE_GALLERY" },
  { label: "Testimonials", path: "/testimonials", flag: "ENABLE_TESTIMONIALS" },
  { label: "Contact", path: "/contactus" },
  { label: "Blog", path: "/blog", flag: "ENABLE_BLOG" },
  { label: "FAQs", path: "/faqs" },
];

/**
 * The one Contact page of the whole site, whose form has the id "enquiry". Zones 2 and 3 add
 * `?from=`, so the page keeps that site's navbar and footer.
 */
export function contactHref(zone: Zone = "main"): string {
  return zone === "main" ? "/contactus" : `/contactus?from=${zone}`;
}

/** The one Privacy Policy page; like Contact, `?from=` keeps the site's navbar and footer. */
export function privacyHref(zone: Zone = "main"): string {
  return zone === "main" ? "/privacy-policy" : `/privacy-policy?from=${zone}`;
}

/** The one About page of the whole site; Zones 2 and 3 add `?from=`, like the Contact page. */
export function aboutHref(zone: Zone = "main"): string {
  return zone === "main" ? "/aboutus" : `/aboutus?from=${zone}`;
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

/** About and Contact are one page each for the whole site; every other link stays in its zone. */
function sharedHref(zone: Zone, path: string): string | undefined {
  if (path === "/aboutus") return aboutHref(zone);
  if (path === "/contactus") return contactHref(zone);
  return undefined;
}

/**
 * The links of the top navbar and the mobile menu. The Blog, Gallery and Testimonials links are
 * hidden when their feature is off. A flag left out falls back to the site config.
 */
export function getNavbarItems(
  zone: Zone = "main",
  flags: {
    ENABLE_BLOG: boolean;
    ENABLE_GALLERY?: boolean;
    ENABLE_TESTIMONIALS?: boolean;
  } = features,
): NavItem[] {
  const on = {
    ENABLE_BLOG: isBlogEnabled(zone, flags),
    ENABLE_GALLERY: flags.ENABLE_GALLERY ?? features.ENABLE_GALLERY,
    ENABLE_TESTIMONIALS: flags.ENABLE_TESTIMONIALS ?? features.ENABLE_TESTIMONIALS,
  };
  return NAVBAR_PATHS.filter((item) => !item.flag || on[item.flag]).map((item) => ({
    label: item.label,
    href: sharedHref(zone, item.path) ?? zoneHref(zone, item.path),
  }));
}

export type FeatureFlags = {
  ENABLE_BLOG: boolean;
  ENABLE_GALLERY: boolean;
  ENABLE_TESTIMONIALS: boolean;
};

/** The flag arguments of the helpers below. A flag left out falls back to the site config. */
type FlagOverrides = Partial<FeatureFlags>;

function resolveFlags(flags: FlagOverrides = {}): FeatureFlags {
  return {
    ENABLE_BLOG: flags.ENABLE_BLOG ?? features.ENABLE_BLOG,
    ENABLE_GALLERY: flags.ENABLE_GALLERY ?? features.ENABLE_GALLERY,
    ENABLE_TESTIMONIALS: flags.ENABLE_TESTIMONIALS ?? features.ENABLE_TESTIMONIALS,
  };
}

/** Whether the gallery routes of a zone are on. */
export function isGalleryEnabled(flags: FlagOverrides = {}): boolean {
  return resolveFlags(flags).ENABLE_GALLERY;
}

/** Whether the testimonials routes of a zone are on. */
export function isTestimonialsEnabled(flags: FlagOverrides = {}): boolean {
  return resolveFlags(flags).ENABLE_TESTIMONIALS;
}

/**
 * One footer link. `path` is zone-relative (or the zone home for "/"), `href` is a finished link,
 * and `flag` hides the link while that feature is off.
 */
type FooterEntry =
  | { label: string; path: string; flag?: keyof FeatureFlags }
  | { label: string; href: string; flag?: keyof FeatureFlags };

/** Footer link lists by zone: COMPANY and RESOURCES. The shared Footer only renders what it is given. */
function footerLists(zone: Zone): { company: FooterEntry[]; resources: FooterEntry[] } {
  const back = backLinks[zone];
  return {
    company: [
      { label: "Home", path: "/" },
      { label: "About", href: aboutHref(zone) },
      { label: "Contact", href: contactHref(zone) },
      { label: "Celebrations", path: "/ourworks" },
      { label: "Gallery", path: "/gallery", flag: "ENABLE_GALLERY" },
      { label: "Testimonials", path: "/testimonials", flag: "ENABLE_TESTIMONIALS" },
    ],
    resources: [
      { label: "Blog", path: "/blog", flag: "ENABLE_BLOG" },
      { label: "FAQs", path: "/faqs" },
      { label: "Free Enquiry", href: enquiryHref(zone) },
      ...(back ? [{ label: back.label, href: back.href }] : []),
    ],
  };
}

export const footerNavigation: Record<Zone, ReturnType<typeof footerLists>> = {
  main: footerLists("main"),
  milestone: footerLists("milestone"),
  weddings: footerLists("weddings"),
};

/** The footer's COMPANY and RESOURCES columns. Blog, Gallery and Testimonials hide with their flags. */
export function getFooterLinks(
  zone: Zone = "main",
  flags: FlagOverrides = {},
): { company: NavItem[]; resources: NavItem[] } {
  const on = resolveFlags(flags);
  const toItem = (entry: FooterEntry): NavItem[] => {
    if (entry.flag === "ENABLE_BLOG" ? !isBlogEnabled(zone, on) : entry.flag && !on[entry.flag]) {
      return [];
    }
    return [
      { label: entry.label, href: "href" in entry ? entry.href : zoneHref(zone, entry.path) },
    ];
  };
  return {
    company: footerNavigation[zone].company.flatMap(toItem),
    resources: footerNavigation[zone].resources.flatMap(toItem),
  };
}
