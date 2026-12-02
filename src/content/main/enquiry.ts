import { en } from "@/lib/utils";

export const MESSAGE_MAX_LENGTH = 1000;

export const enquiryContent = {
  labels: {
    name: en("Your name"),
    phone: en("Phone number"),
    eventType: en("Type of celebration"),
    preferredDate: en("Preferred date (optional)"),
    guestCount: en("Number of guests"),
    venueStatus: en("Venue"),
    serviceInterest: en("Services you are interested in"),
    message: en("Message (optional)"),
  },
  eventTypeOptions: [
    en("60th wedding (Shashtiabdapoorthi)"),
    en("70th wedding (Bheema Ratha Shanthi)"),
    en("80th wedding (Sathabhishekam)"),
    en("Wedding"),
    en("Other"),
  ],
  guestCountOptions: [en("Up to 50"), en("50 to 100"), en("More than 100"), en("Not sure yet")],
  venueStatusOptions: [
    en("We have a venue"),
    en("We need help finding a venue"),
    en("Not decided yet"),
  ],
  serviceInterestOptions: [
    en("Venue"),
    en("Decoration and stage"),
    en("Catering"),
    en("Photography and videography"),
    en("Accommodation for guests"),
    en("Full wedding planning"),
  ],
  hints: {
    phone: en("We will only use this to reply to you."),
    message: en(
      "Tell us anything that matters to your family, such as customs, elders' needs or travel.",
    ),
  },
  selectPlaceholder: en("Select"),
  consent: en("I agree to be contacted about my enquiry."),
  submit: en("Send enquiry"),
  sending: en("Sending..."),
  /** Shown in place of the form after a successful send, in every zone */
  thankYou: {
    heading: en("Thank you."),
    text: en("We have received your details and will get back to you soon."),
    sub: en("If it is urgent, call or WhatsApp us now."),
    homeButton: en("Back to home"),
  },
  error: en("Something went wrong. Please call or WhatsApp us instead."),
  rateLimit: en("Too many attempts. Please wait a few minutes or call us."),
  validation: {
    name: en("Please enter your name."),
    phone: en("Please enter a valid 10-digit mobile number."),
    consent: en("Please tick the consent box."),
    eventType: en("Please choose a celebration type."),
    // Not in the copy deck; kept short and neutral
    date: en("Please enter a valid date."),
    guestCount: en("Please choose one of the options."),
    venueStatus: en("Please choose one of the options."),
    serviceInterest: en("Please choose from the listed services."),
    message: en("Please keep your message under 1000 characters."),
  },
  callButton: en("Call us"),
  /** "Call +91 99628 40408" button on the thank-you state */
  callNumberButton: en("Call"),
  whatsappButton: en("WhatsApp us"),
} as const;
