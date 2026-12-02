import { enquiryContent } from "@/content/main/enquiry";
import { milestoneCeremonies } from "@/content/milestone/home";
import {
  guestOptions,
  kaalamOptions,
  packageCopy,
  serviceLevels,
} from "@/content/milestone/packages";
import type { EnquiryQueryOptions } from "@/lib/enquiryQuery";
import { t } from "@/lib/utils";

const [sixtieth, seventieth, eightieth, wedding, other] = enquiryContent.eventTypeOptions.map(
  (option) => t(option),
) as [string, string, string, string, string];

/** The form's "Type of celebration" value for each ceremony and wedding stage id. */
const eventTypeById: Record<string, string> = {
  "60th": sixtieth,
  "70th": seventieth,
  "80th": eightieth,
  engagement: other,
  wedding,
  reception: wedding,
};

/** What the address query may prefill: the choices made on a "Plan this" or arrangement button. */
export const contactQueryOptions: EnquiryQueryOptions = {
  eventTypes: {
    ...eventTypeById,
    ...Object.fromEntries(
      milestoneCeremonies.map((c) => [c.queryId, eventTypeById[c.queryId] ?? other]),
    ),
  },
  guests: Object.fromEntries(
    guestOptions.map((o) => [o.id, { guestCount: o.guestCount, label: t(o.label) }]),
  ),
  kaalam: Object.fromEntries(kaalamOptions.map((o) => [o.id, t(o.label)])),
  services: Object.fromEntries(serviceLevels.map((o) => [o.id, t(o.label)])),
  message: { prefix: t(packageCopy.messagePrefix), summaryTemplate: packageCopy.summaryTemplate },
};
