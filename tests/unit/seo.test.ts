import { describe, expect, it } from "vitest";
import { buildMetadata } from "@/lib/seo";

describe("buildMetadata()", () => {
  it("applies the title template and builds canonical and Open Graph data", () => {
    const meta = buildMetadata({
      title: "Our Services",
      description: "Desc",
      path: "/services",
      indexable: true,
    });
    expect(meta.title).toEqual({ absolute: "Our Services | Iraivi Events" });
    expect(meta.description).toBe("Desc");
    expect(meta.alternates?.canonical).toMatch(/\/services$/);
    expect(meta.openGraph?.title).toBe("Our Services | Iraivi Events");
    expect(meta.twitter).toMatchObject({ card: "summary_large_image" });
  });

  it("uses the default title and description on the home page", () => {
    const meta = buildMetadata({ path: "/", indexable: true });
    expect(meta.title).toEqual({
      absolute: "Iraivi Events | Event Management in Mayiladuthurai & Thirukkadaiyur",
    });
    expect(meta.description).toContain("milestone wedding ceremonies");
  });

  it("forces noindex when the site is not indexable", () => {
    const meta = buildMetadata({ path: "/", indexable: false });
    expect(meta.robots).toEqual({ index: false, follow: false });
  });

  it("allows indexing when indexable", () => {
    const meta = buildMetadata({ path: "/", indexable: true });
    expect(meta.robots).toEqual({ index: true, follow: true });
  });
});
