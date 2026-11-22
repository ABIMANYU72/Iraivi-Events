import type { EnquiryCopyOverrides } from "@/components/forms/EnquiryForm";
import { MILESTONE_BASE } from "@/config/milestone";
import { en } from "@/lib/utils";

/** Zone 2 wording for the shared enquiry form. */
export const milestoneEnquiry = {
  eventTypeOptions: [
    en("60th wedding (Shashtiabdapoorthi)"),
    en("70th wedding (Bheema Ratha Shanthi)"),
    en("80th wedding (Sathabhishekam)"),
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
    homeHref: MILESTONE_BASE,
    /** A lit diya beside the thank-you tick (a design flag, not copy) */
    diya: true,
  } satisfies EnquiryCopyOverrides,
} as const;
