import type { EnquiryCopyOverrides } from "@/components/forms/EnquiryForm";
import { en } from "@/lib/utils";

/** Zone 2 wording for the shared enquiry form. */
export const milestoneEnquiry = {
  eventTypeOptions: [
    en("60th wedding (Shashtiapthapoorthi)"),
    en("70th wedding (Bheema Ratha Shanthi)"),
    en("80th wedding (Sadabishekam)"),
    en("Not sure yet"),
  ],
  copy: {
    labels: {
      name: en("Your Name"),
      phone: en("Your Phone Number"),
      eventType: en("Ceremony"),
      preferredDate: en("Preferred date (optional)"),
      guestCount: en("Number of guests"),
      message: en("Your Message"),
    },
    submit: en("Send Message"),
    success: en(
      "Thank you. We have received your details and will get back to you soon. You can also call or WhatsApp us.",
    ),
  } satisfies EnquiryCopyOverrides,
} as const;
