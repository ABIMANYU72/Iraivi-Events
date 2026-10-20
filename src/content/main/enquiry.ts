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
    en("60th wedding"),
    en("70th wedding"),
    en("80th wedding (Sadabishekam)"),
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
  selectPlaceholder: en("Select"),
  consent: en("I agree to be contacted about my enquiry."),
  submit: en("Send enquiry"),
  sending: en("Sending..."),
  success: en(
    "Thank you. We have received your enquiry and will get back to you. You can also call or WhatsApp us.",
  ),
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
  whatsappButton: en("WhatsApp us"),
} as const;
