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
  hints: {
    call: en("Speak to us about your date and guests."),
    whatsapp: en("Share details and photos at your pace."),
  },
  form: {
    heading: en("Share your details"),
    helper: en(
      "Tell us the date, the number of guests and any customs your family follows. If you do not know all of this yet, share what you have.",
    ),
    source: "milestone-contact",
  },
  next: {
    heading: en("What happens next"),
    steps: [
      en("We call or message you"),
      en("We send a personalised plan with venue options, rituals and all arrangements"),
      en("You confirm, and we take care of everything"),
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
