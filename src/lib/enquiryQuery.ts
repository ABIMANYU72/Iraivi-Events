import { contactHref } from "@/config/navigation";
import type { HrefZone } from "@/lib/zoneHref";

/** Values the enquiry form can be asked to fill in. */
export type EnquiryPrefill = {
  eventType?: string;
  guestCount?: string;
  message?: string;
};

/** The query parameters a Contact page understands. */
export type EnquiryQueryParam = "ceremony" | "event" | "guests" | "kaalam" | "service";

/**
 * What a Contact page accepts from the address, by id. Anything not listed here is ignored, so a
 * hand-edited link can never put an unexpected value in the form.
 */
export type EnquiryQueryOptions = {
  /** ?ceremony= (Zone 2) or ?event= (Zone 3): id to the "Type of celebration" option value */
  eventTypes: Record<string, string>;
  /** ?guests=: id to the "Number of guests" option value and the label used in the message */
  guests?: Record<string, { guestCount: string; label: string }>;
  /** ?kaalam=: id to its label */
  kaalam?: Record<string, string>;
  /** ?service=: id to its label */
  services?: Record<string, string>;
  /** Builds the message when guests, kaalam and service are all given */
  message?: { prefix: string; summaryTemplate: string };
  /** Selected when an arrangement is chosen but no ceremony was */
  fallbackEventType?: string;
};

type ParamReader = { get(name: string): string | null };

function own<T>(map: Record<string, T> | undefined, key: string | null): T | undefined {
  if (!map || key === null || !Object.prototype.hasOwnProperty.call(map, key)) return undefined;
  return map[key];
}

/** Reads and validates the query parameters; the result only holds values from the allowed lists. */
export function parseEnquiryQuery(
  params: ParamReader,
  options: EnquiryQueryOptions,
): EnquiryPrefill {
  const result: EnquiryPrefill = {};
  const eventType = own(options.eventTypes, params.get("ceremony") ?? params.get("event"));
  const guest = own(options.guests, params.get("guests"));
  const kaalam = own(options.kaalam, params.get("kaalam"));
  const service = own(options.services, params.get("service"));

  if (eventType) result.eventType = eventType;
  if (guest) result.guestCount = guest.guestCount;
  if (!eventType && (guest || kaalam || service) && options.fallbackEventType) {
    result.eventType = options.fallbackEventType;
  }
  if (guest && kaalam && service && options.message) {
    const summary = options.message.summaryTemplate
      .replace("{guests}", guest.label)
      .replace("{kaalam}", kaalam)
      .replace("{service}", service);
    result.message = `${options.message.prefix} ${summary}`;
  }
  return result;
}

/**
 * The link to the Contact page at the form, with the choices as query parameters, for
 * example /contactus?from=milestone&ceremony=60th&guests=g50#enquiry
 */
export function enquiryQueryHref(
  zone: HrefZone,
  params: Partial<Record<EnquiryQueryParam, string>> = {},
): string {
  const [path, from] = contactHref(zone).split("?");
  const search = new URLSearchParams(from);
  for (const [key, value] of Object.entries(params)) {
    if (value) search.set(key, value);
  }
  const query = search.toString();
  return `${path}${query ? `?${query}` : ""}#enquiry`;
}
