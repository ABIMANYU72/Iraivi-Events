import { en } from "@/lib/utils";

export const layoutContent = {
  /** Top-of-page bar. Leave the text empty to switch the bar off in that zone. */
  announcement: en("Planning a celebration? Call or WhatsApp +91 99628 40408."),
  skipLink: en("Skip to main content"),
  menuOpen: en("Open menu"),
  menuClose: en("Close menu"),
  callButton: en("Call us"),
  whatsappButton: en("WhatsApp"),
  stickyBar: { call: en("Call"), whatsapp: en("WhatsApp") },
  footer: {
    tagline: en("Event management in Mayiladuthurai and Thirukkadaiyur, Tamil Nadu."),
    quickLinksHeading: en("Quick links"),
    contactHeading: en("Contact"),
    legalPrivacy: en("Privacy Policy"),
    copyright: "© {year} Iraivi Events. All Rights Reserved.",
    note: en("Call or WhatsApp us to start planning."),
  },
  floatingWhatsappLabel: en("Chat with us on WhatsApp"),
  breadcrumbHome: en("Home"),
  /** Used by the back-to-top button and the hero scroll hint (design Phase 1 and 2) */
  backToTop: en("Back to top"),
  scrollHint: en("Scroll"),
  navLabel: en("Main navigation"),
  mobileNavLabel: en("Mobile navigation"),
} as const;
