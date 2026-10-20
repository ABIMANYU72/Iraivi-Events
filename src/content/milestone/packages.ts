import { en, type LocalizedString } from "@/lib/utils";

export type PackageOption = { id: string; label: LocalizedString };

/** Labels are shown exactly as written; "Oru Kaalam" and "Irandu Kaalam" are not explained. */
export const guestOptions: Array<PackageOption & { guestCount: string }> = [
  { id: "g50", label: en("50 Guests"), guestCount: "Up to 50" },
  { id: "g100", label: en("100 Guests"), guestCount: "50 to 100" },
];

export const kaalamOptions: PackageOption[] = [
  { id: "oru", label: en("Oru Kaalam") },
  { id: "irandu", label: en("Irandu Kaalam") },
];

export const serviceLevels: PackageOption[] = [
  { id: "basic", label: en("Basic") },
  { id: "premium", label: en("Premium") },
];

/**
 * Optional inclusion lists per service level. Empty until the owner confirms them; when filled,
 * they appear automatically under the selector. Example: { basic: ["..."] }
 */
export const inclusions: Partial<Record<"basic" | "premium", LocalizedString[]>> = {};

export const packageCopy = {
  heading: en("Ceremony Arrangement Options"),
  subheading: en(
    "Flexible arrangements for Shashtiapthapoorthi and Sadabishekam ceremonies, based on guest count and preferences.",
  ),
  groupLabels: { guests: en("Guests"), kaalam: en("Kaalam"), service: en("Service") },
  summaryTemplate: "{guests} · {kaalam} · {service}",
  button: en("Ask about this arrangement"),
  footnote: en("Exact inclusions are confirmed in your personalised plan."),
  resultHeading: en("Your selection"),
  resultBody: en(
    "We will share what this arrangement includes and the cost when we talk. Call or send your details.",
  ),
  inclusionsHeading: en("What is included"),
  /** Used to pre-fill the enquiry message */
  messagePrefix: en("I would like to ask about this arrangement:"),
} as const;
