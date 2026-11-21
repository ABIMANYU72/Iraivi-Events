import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { backwardsTimes, formatClock, parseTime } from "@/components/weddings-blog/muhurthamTime";
import { getAllPosts } from "@/lib/blog";

describe("backwards-from-the-muhurtham times", () => {
  it("parses and formats clock times", () => {
    expect(parseTime("07:30")).toBe(450);
    expect(parseTime("25:00")).toBeNull();
    expect(parseTime("")).toBeNull();
    expect(formatClock(450)).toBe("7:30 AM");
    expect(formatClock(12 * 60)).toBe("12:00 PM");
    expect(formatClock(0)).toBe("12:00 AM");
  });

  it("reproduces the printable sample for a 7:30 AM muhurtham", () => {
    const times = backwardsTimes(parseTime("07:30")!).map((s) => formatClock(s.at));
    expect(times).toEqual(["7:30 AM", "7:00 AM", "6:30 AM", "6:00 AM", "5:00 AM", "4:30 AM"]);
  });

  it("wraps past midnight for very early muhurthams", () => {
    const times = backwardsTimes(parseTime("01:00")!).map((s) => formatClock(s.at));
    expect(times.at(-1)).toBe("10:00 PM");
  });

  it("ships the run-sheet PDF the post links to", () => {
    const post = getAllPosts("weddings").find((p) => p.slug === "wedding-day-schedule-run-sheet");
    expect(post?.pdf?.href).toBeTruthy();
    expect(existsSync(path.join(process.cwd(), "public", post!.pdf!.href))).toBe(true);
  });
});
