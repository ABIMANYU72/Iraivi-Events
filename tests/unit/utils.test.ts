import { describe, expect, it } from "vitest";
import { cx, t } from "@/lib/utils";

describe("t()", () => {
  it("returns English by default", () => {
    expect(t({ en: "Hello", ta: "x" })).toBe("Hello");
  });
  it("returns the requested locale when present", () => {
    expect(t({ en: "Hello", ta: "Vanakkam" }, "ta")).toBe("Vanakkam");
  });
  it("falls back to English when the locale entry is missing or empty", () => {
    expect(t({ en: "Hello" }, "ta")).toBe("Hello");
    expect(t({ en: "Hello", ta: "" }, "ta")).toBe("Hello");
  });
});

describe("cx()", () => {
  it("joins truthy class names only", () => {
    expect(cx("a", false, undefined, "b", null)).toBe("a b");
  });
});
