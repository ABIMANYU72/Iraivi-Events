import { en } from "@/lib/utils";

export const milestoneContactPage = {
  seo: {
    title: "Contact Iraivi Events, Thirukkadaiyur",
    description:
      "Call, WhatsApp or send your details to plan a 60th, 70th or 80th wedding ceremony at Thirukkadaiyur with Iraivi Events.",
  },
  title: en("Contact Us"),
  intro: en(
    "Reach out to us to start planning your special Shashtiapthapoorthi or Sadabishekam today. Let's bring your vision to life with beauty and tradition.",
  ),
  cards: {
    call: en("Call us"),
    whatsapp: en("WhatsApp"),
    whatsappButton: en("Chat on WhatsApp"),
    visit: en("Visit"),
    follow: en("Follow us"),
  },
  form: { heading: en("Share your details"), source: "milestone-contact" },
  map: {
    heading: en("Find us"),
    button: en("Load map"),
    note: en("The map loads from Google when you click."),
    title: en("Map showing the Iraivi Events location"),
  },
} as const;
