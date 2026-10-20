import { en } from "@/lib/utils";

/** General text. The owner should review it before launch (see README). */
export const privacy = {
  seo: {
    title: "Privacy Policy",
    description: "How Iraivi Events collects and uses the details you share with us.",
  },
  title: en("Privacy Policy"),
  summary: en(
    "In short: we use your details only to reply to your enquiry and plan your celebration. We do not sell them.",
  ),
  sections: [
    {
      heading: en("What we collect"),
      text: en(
        "Your name, phone number, the type of celebration, preferred date, number of guests and message, when you submit an enquiry form. We also receive your phone number and messages if you contact us by call or WhatsApp.",
      ),
    },
    {
      heading: en("How we use it"),
      text: en(
        "To respond to your enquiry and plan your celebration. We do not sell your details.",
      ),
    },
    {
      heading: en("Who can see it"),
      text: en(
        "Our team, and service providers that help us run the website and email, such as hosting and email delivery.",
      ),
    },
    {
      heading: en("Analytics"),
      text: en(
        "This website uses analytics tools such as Google Tag Manager, Google Analytics and Microsoft Clarity to understand how the site is used. These tools may use cookies.",
      ),
    },
    {
      heading: en("How long we keep it"),
      text: en("Only as long as needed to handle your enquiry and the services that follow."),
    },
    {
      heading: en("Your choices"),
      text: en("Contact us to ask us to correct or delete your details."),
    },
  ],
  contactHeading: en("Contact"),
  phoneLabel: en("Phone"),
  emailLabel: en("Email"),
  lastUpdated: en("Last updated: 20 October 2026"),
} as const;
