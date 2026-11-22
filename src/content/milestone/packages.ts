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

export type PackageDetailSection = { title: LocalizedString; items: LocalizedString[] };

/**
 * Full arrangement details for every guests / kaalam / service combination, taken from the live
 * site. Keyed "guestId|kaalamId|serviceId".
 */
export const packageDetailKey = (guest: string, kaalam: string, service: string) =>
  `${guest}|${kaalam}|${service}`;

const sizeFacts: Record<
  string,
  Record<string, { guests: number; rooms: number; photos: number }>
> = {
  g50: {
    oru: { guests: 50, rooms: 10, photos: 120 },
    irandu: { guests: 50, rooms: 20, photos: 200 },
  },
  g100: {
    oru: { guests: 100, rooms: 20, photos: 250 },
    irandu: { guests: 100, rooms: 40, photos: 300 },
  },
};

function buildDetails(
  guest: string,
  kaalam: "oru" | "irandu",
  service: "basic" | "premium",
): PackageDetailSection[] {
  const f = sizeFacts[guest]![kaalam]!;
  const basic = service === "basic";
  const oru = kaalam === "oru";
  const section = (title: string, items: string[]): PackageDetailSection => ({
    title: en(title),
    items: items.map((item) => en(item)),
  });

  const sections: PackageDetailSection[] = [
    section("Pooja", [
      "Pooja and Homam with 16 Kalasam",
      ...(oru
        ? [
            basic ? "Conducted in a common shared space" : "Conducted in a private space",
            "Morning session only",
          ]
        : [
            "Evening and morning sessions",
            basic ? "Conducted in a common shared space" : "Conducted in a private space",
          ]),
    ]),
    section(
      "Hall",
      basic
        ? [
            "Air-conditioned hall",
            "Minimal decoration",
            guest === "g50" && oru
              ? "Seating for 50 guests to receive Aashirvaadham"
              : `Seating for ${f.guests} guests`,
          ]
        : ["Private hall", "Aashirvaadham conducted in the same space"],
    ),
    section(
      "Food",
      oru
        ? ["Breakfast with coffee", "Lunch"]
        : ["Evening tiffin", "Dinner", "Early morning coffee", "Breakfast with coffee", "Lunch"],
    ),
    section("Rooms", [
      `Rooms arranged for ${f.rooms} guests`,
      "Additional rooms available at extra cost",
    ]),
    section("Photography & Videography", [
      "One photo camera",
      "One video camera",
      `${basic ? "Synthetic album" : "Trendy synthetic album"} – ${f.photos} photos${
        basic && guest === "g50" && oru ? " (acrylic pad)" : ""
      }`,
      "One pendrive with all photos",
      "One pendrive with edited video",
    ]),
  ];
  if (!basic) {
    sections.push(
      section("Decoration", [
        "Moderate artificial flower decoration",
        "Additional decoration at extra cost",
      ]),
    );
  }
  sections.push(
    section("Mangala Isai", [basic ? "Common Mangala Isai team" : "Special Mangala Isai team"]),
  );
  return sections;
}

export const packageDetails: Record<string, PackageDetailSection[]> = Object.fromEntries(
  (["g50", "g100"] as const).flatMap((g) =>
    (["oru", "irandu"] as const).flatMap((k) =>
      (["basic", "premium"] as const).map((s) => [
        packageDetailKey(g, k, s),
        buildDetails(g, k, s),
      ]),
    ),
  ),
);

export const packageCopy = {
  heading: en("Ceremony Arrangement Options"),
  subheading: en(
    "Flexible arrangements for Shashtiabdapoorthi and Sathabhishekam ceremonies, based on guest count and preferences.",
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
