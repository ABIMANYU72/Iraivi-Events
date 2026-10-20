import { milestone } from "@/config/milestone";

type Pricing = {
  display: "on-request" | "from";
  startingFrom: number;
  onRequestText: string;
  fromText: string;
};

/**
 * The pricing line under the arrangement selector. "on-request" shows the call-for-price text;
 * "from" shows the "starts from" text, with the amount in it kept in step with `startingFrom`.
 */
export function getPricingLine(pricing: Pricing = milestone.pricing): string {
  if (pricing.display !== "from") return pricing.onRequestText;
  const amount = `₹${pricing.startingFrom.toLocaleString("en-IN")}`;
  return pricing.fromText.replace(/₹[\d,]+/, amount);
}
