import { en } from "@/lib/utils";

export const weddingsContactPage = {
  seo: {
    title: "Contact Us",
    description:
      "Call, WhatsApp or send your wedding plans to Iraivi Events in Mayiladuthurai, Tamil Nadu.",
  },
  title: en("Contact Iraivi Events"),
  intro: en(
    "The quickest way to reach us is by phone or WhatsApp. You can also send your details and we will get back to you.",
  ),
  cards: {
    call: en("Call us"),
    whatsapp: en("WhatsApp"),
    whatsappButton: en("Chat on WhatsApp"),
    visit: en("Visit"),
    follow: en("Follow us"),
  },
  form: {
    heading: en("Tell us about your wedding"),
    helper: en(
      "A rough idea is enough. Tell us the stage you are planning, the approximate date and the number of guests.",
    ),
    source: "weddings-contact",
  },
  next: {
    heading: en("What happens next"),
    steps: [
      en("We call or message you"),
      en("We discuss your plans, customs and budget"),
      en("We send a clear plan and quote"),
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
