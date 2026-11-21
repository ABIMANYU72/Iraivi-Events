import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  BUDGET_SPLIT,
  contingencyOf,
  extraGuestCost,
  formatINR,
  plannedAmounts,
} from "@/components/weddings-blog/budgetSplit";

describe("wedding budget split", () => {
  it("adds up to 100 percent before contingency", () => {
    expect(BUDGET_SPLIT.reduce((sum, row) => sum + row.share, 0)).toBe(100);
  });

  it("puts hall and decoration at 27 percent and catering at 30, as the post states", () => {
    const share = (name: string) => BUDGET_SPLIT.find((r) => r.name === name)!.share;
    expect(share("Hall / venue") + share("Decoration")).toBe(27);
    expect(share("Catering")).toBe(30);
  });

  it("splits a base budget without losing or adding rupees", () => {
    for (const base of [1000000, 2500000, 5000000]) {
      const total = plannedAmounts(base).reduce((a, b) => a + b, 0);
      expect(Math.round(total)).toBe(base);
    }
  });

  it("works out the demonstration contingency and totals", () => {
    expect(contingencyOf(1000000)).toBe(100000);
    expect(1000000 + contingencyOf(1000000)).toBe(1100000);
    expect(2500000 + contingencyOf(2500000)).toBe(2750000);
    expect(5000000 + contingencyOf(5000000)).toBe(5500000);
  });

  it("works out the extra-guests example", () => {
    expect(extraGuestCost(50, 300, 0)).toBe(15000);
    expect(extraGuestCost(50, 300, 100)).toBe(20000);
  });

  it("uses Indian digit grouping", () => {
    expect(formatINR(2750000)).toBe("₹27,50,000");
    expect(formatINR(1100000)).toBe("₹11,00,000");
  });

  it("ships the spreadsheet the post links to", () => {
    expect(
      existsSync(
        path.join(process.cwd(), "public", "downloads", "iraivi-wedding-budget-worksheet.xlsx"),
      ),
    ).toBe(true);
  });
});
