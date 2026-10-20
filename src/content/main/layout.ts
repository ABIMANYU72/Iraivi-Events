import { en } from "@/lib/utils";

export const layoutContent = {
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
    note: en("Call or WhatsApp us to start planning."),
  },
  floatingWhatsappLabel: en("Chat with us on WhatsApp"),
  breadcrumbHome: en("Home"),
  navLabel: en("Main navigation"),
  mobileNavLabel: en("Mobile navigation"),
} as const;
