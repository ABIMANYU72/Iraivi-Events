import type { EnquiryCopyOverrides } from "@/components/forms/EnquiryForm";
import { en } from "@/lib/utils";

/** Zone 3 wording for the shared enquiry form. */
export const weddingsEnquiry = {
  eventTypeOptions: [
    en("Wedding"),
    en("Engagement"),
    en("Reception"),
    en("Engagement, wedding and reception"),
    en("Other"),
  ],
  copy: {
    labels: {
      name: en("Your name"),
      phone: en("Phone number"),
      eventType: en("Type of celebration"),
      preferredDate: en("Wedding date (optional)"),
      guestCount: en("Number of guests"),
      venueStatus: en("Venue"),
      serviceInterest: en("Services you are interested in"),
      message: en("Message (optional)"),
    },
    submit: en("Send enquiry"),
    success: en(
      "Thank you. We have received your details and will get back to you soon. You can also call or WhatsApp us.",
    ),
  } satisfies EnquiryCopyOverrides,
} as const;
