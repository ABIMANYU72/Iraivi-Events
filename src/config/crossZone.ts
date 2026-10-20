import { MILESTONE_BASE } from "@/config/milestone";
import { WEDDINGS_BASE } from "@/config/weddings";
import { en, type LocalizedString } from "@/lib/utils";

export type CrossZoneKey = "main" | "milestone" | "weddings";

export type CrossZoneLink = { label: LocalizedString; href: string };

export type CrossZoneBlock = {
  heading: LocalizedString;
  /** Optional line under the heading */
  text?: LocalizedString;
  buttonLabel: LocalizedString;
  href: string;
};

export type CrossZoneEntry = {
  /** Heading of the footer column */
  footerHeading: LocalizedString;
  /** Links shown in the footer column of this zone */
  links: CrossZoneLink[];
  /** "Looking for ..." block shown on the About page (and the Zone 3 home) */
  aboutBlock?: CrossZoneBlock;
};

const MILESTONE_LINK: CrossZoneLink = {
  label: en("Milestone Weddings (60th, 70th, 80th)"),
  href: MILESTONE_BASE,
};
const WEDDINGS_LINK: CrossZoneLink = { label: en("Weddings"), href: WEDDINGS_BASE };

/**
 * Where each zone points visitors who are looking for something else. Footers and About pages
 * read this, so adding a zone or changing a target needs no component change.
 */
export const crossZone: Record<CrossZoneKey, CrossZoneEntry> = {
  main: {
    footerHeading: en("Our services"),
    links: [MILESTONE_LINK, WEDDINGS_LINK],
  },
  milestone: {
    footerHeading: en("Other services"),
    links: [WEDDINGS_LINK],
    aboutBlock: {
      heading: en("Looking for general event planning or weddings?"),
      buttonLabel: en("Visit Iraivi Events"),
      href: "/",
    },
  },
  weddings: {
    footerHeading: en("Other services"),
    links: [MILESTONE_LINK],
    aboutBlock: {
      heading: en("Planning a 60th, 70th or 80th wedding ceremony?"),
      text: en(
        "Our Milestone Weddings service is designed for these ceremonies at Thirukkadaiyur.",
      ),
      buttonLabel: en("Visit Milestone Weddings"),
      href: MILESTONE_BASE,
    },
  },
};

export function getCrossZone(zone: CrossZoneKey): CrossZoneEntry {
  return crossZone[zone];
}
