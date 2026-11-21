/** The suggested starting split of the base budget. Shares add up to 100. */
export const BUDGET_SPLIT = [
  { name: "Hall / venue", share: 18, note: "Advance, balance, extra hours" },
  { name: "Catering", share: 30, note: "Per-guest rate, meal count" },
  { name: "Decoration", share: 9, note: "Stage, flowers, entrance" },
  { name: "Photography and video", share: 8, note: "Package and additional hours" },
  { name: "Guest rooms", share: 6, note: "Room count and nights" },
  { name: "Priests and rituals", share: 4, note: "Confirm requirements with priest" },
  { name: "Clothes and jewellery", share: 12, note: "Separate family allocations" },
  { name: "Travel and transport", share: 4, note: "Guest pickups and vehicles" },
  { name: "Gifts and invitations", share: 4, note: "Quantity and delivery" },
  { name: "Miscellaneous", share: 5, note: "Other approved expenses" },
] as const;

/** The contingency is kept separate, on top of the base budget. */
export const CONTINGENCY_RATE = 0.1;

/** Planned amount for each category from a base budget. */
export function plannedAmounts(base: number): number[] {
  return BUDGET_SPLIT.map((row) => (base * row.share) / 100);
}

export function contingencyOf(base: number): number {
  return base * CONTINGENCY_RATE;
}

/** 2500000 -> "₹25,00,000" (Indian digit grouping). */
export function formatINR(value: number): string {
  return `₹${Math.round(value).toLocaleString("en-IN")}`;
}

/** Extra cost of added guests: guests x (food cost + other variable cost per guest). */
export function extraGuestCost(guests: number, food: number, other: number): number {
  return guests * (food + other);
}
