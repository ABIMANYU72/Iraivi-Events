/** The suggested venue criteria and their weights. They add up to 100. */
export const VENUE_CRITERIA = [
  { name: "Main hall capacity and dining space", weight: 20 },
  { name: "Parking and vehicle access", weight: 10 },
  { name: "Air conditioning and power backup", weight: 10 },
  { name: "Guest accommodation and rooms", weight: 8 },
  { name: "Distance and transport convenience", weight: 8 },
  { name: "Kitchen facilities", weight: 10 },
  { name: "Decoration and catering flexibility", weight: 8 },
  { name: "Overall cost and included facilities", weight: 14 },
  { name: "Availability and booking clarity", weight: 12 },
] as const;

/** Weighted points = (score ÷ 5) × weight. */
export function weightedPoints(score: number, weight: number): number {
  return (score / 5) * weight;
}

/** Total out of 100 for a list of 1 to 5 scores, one per weight. */
export function weightedTotal(scores: number[], weights: number[]): number {
  return scores.reduce((sum, score, i) => sum + weightedPoints(score, weights[i] ?? 0), 0);
}
