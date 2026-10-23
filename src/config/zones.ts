/**
 * The three services of Iraivi Events, as the zone switcher in the navbar (and the "Switch site"
 * section of the mobile menu) lists them. Change a label, tagline, link or logo here; no component
 * needs to change. `accent` is a colour token: it tints the row's gold bar and logo rim.
 */
export type ZoneId = "main" | "milestone" | "weddings";

export type ZoneEntry = {
  id: ZoneId;
  label: string;
  tagline: string;
  /** The zone's home page */
  href: string;
  logo: { src: string; width: number; height: number };
  accent: string;
};

export const zones: readonly ZoneEntry[] = [
  {
    id: "main",
    label: "Iraivi Events",
    tagline: "All our services",
    href: "/",
    logo: { src: "/images/logos/iraivi-events-emblem.png", width: 88, height: 88 },
    accent: "var(--color-accent)",
  },
  {
    id: "milestone",
    label: "Milestone Weddings",
    tagline: "60th, 70th and 80th ceremonies at Thirukkadaiyur",
    href: "/60th-wedding-thirukkadaiyur",
    logo: { src: "/images/logos/Milestone_Wedding_Logo.webp", width: 88, height: 88 },
    accent: "var(--color-accent)",
  },
  {
    id: "weddings",
    label: "Weddings",
    tagline: "Engagements, weddings and receptions",
    href: "/weddings",
    logo: { src: "/images/logos/Wedding_Logo.webp", width: 88, height: 88 },
    accent: "var(--color-rose-gold)",
  },
];

/** The words of the switcher. */
export const zoneSwitcherCopy = {
  /** Accessible name of the chevron button */
  buttonLabel: "Switch between Iraivi Events services",
  /** Heading above the three rows of the dropdown */
  heading: "Switch to",
  /** Badge on the row of the site the visitor is on */
  here: "You are here",
  /** Heading of the section in the mobile menu */
  mobileHeading: "Switch site",
} as const;
