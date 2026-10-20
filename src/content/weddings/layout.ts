import { en } from "@/lib/utils";

export const weddingsLayout = {
  breadcrumbRoot: en("Weddings by Iraivi Events"),
  footer: {
    tagline: en("Weddings by Iraivi Events"),
    description: en(
      "We plan weddings, engagements and receptions in Mayiladuthurai and Thirukkadaiyur, with warmth and attention to every detail.",
    ),
    note: en("Call or WhatsApp us to start planning."),
    quickLinksHeading: en("Quick Links"),
    contactHeading: en("Contact Us"),
    followHeading: en("Follow Us"),
    legalPrivacy: en("Privacy Policy"),
    copyright: "© {year} Iraivi Events. All Rights Reserved.",
  },
} as const;
