import type { EnquiryCopyOverrides } from "@/components/forms/EnquiryForm";
import { WEDDINGS_BASE } from "@/config/weddings";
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
      preferredDate: en("Preferred date (optional)"),
      guestCount: en("Number of guests"),
      venueStatus: en("Venue"),
      serviceInterest: en("Services you are interested in"),
      message: en("Message (optional)"),
    },
    submit: en("Send enquiry"),
    homeHref: WEDDINGS_BASE,
    celebrate: true,
  } satisfies EnquiryCopyOverrides,
} as const;
