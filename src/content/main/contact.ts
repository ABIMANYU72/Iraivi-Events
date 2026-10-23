import { en } from "@/lib/utils";

export const contactPage = {
  seo: {
    title: "Contact Us",
    description:
      "Call, WhatsApp or send an enquiry to Iraivi Events in Mayiladuthurai and Thirukkadaiyur, Tamil Nadu.",
  },
  title: en("Contact Iraivi Events"),
  intro: en(
    "The quickest way to reach us is by phone or WhatsApp. You can also send an enquiry and we will get back to you.",
  ),
  cards: {
    call: en("Call us"),
    whatsapp: en("WhatsApp"),
    whatsappButton: en("Chat on WhatsApp"),
    email: en("Email"),
    visit: en("Visit"),
    hours: en("Hours"),
    follow: en("Follow us"),
  },
  /** One short line under each quick-contact card title */
  hints: {
    call: en("Speak to us directly."),
    whatsapp: en("Send photos, dates or questions."),
    email: en("For longer messages."),
    visit: en("By appointment is best. Call first."),
  },
  form: {
    heading: en("Send us your enquiry"),
    source: "main-contact",
  },
  next: {
    heading: en("What happens next"),
    steps: [
      en("1. We read your enquiry."),
      en("2. We call or message you to understand your plans."),
      en("3. We send you a clear plan and quote."),
    ],
  },
  map: {
    heading: en("Find us"),
    button: en("Load map"),
    note: en("The map loads from Google when you click."),
    title: en("Map showing the Iraivi Events location"),
    /** Plain links to Google Maps; nothing is loaded from Google for them */
    directions: en("Get directions"),
    open: en("Open in Google Maps"),
  },
} as const;
