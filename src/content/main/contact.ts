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
  },
  form: {
    heading: en("Send us your enquiry"),
    source: "main-contact",
  },
  map: {
    heading: en("Find us"),
    button: en("Load map"),
    note: en("The map loads from Google when you click."),
    title: en("Map showing the Iraivi Events location"),
  },
} as const;
