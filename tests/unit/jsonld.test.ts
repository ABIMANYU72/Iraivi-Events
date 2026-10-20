import { describe, expect, it } from "vitest";
import { serializeJsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld/breadcrumb";

describe("buildBreadcrumbJsonLd()", () => {
  it("numbers items from 1 and uses absolute URLs", () => {
    const data = buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ]);
    expect(data["@type"]).toBe("BreadcrumbList");
    expect(data.itemListElement.map((i) => i.position)).toEqual([1, 2]);
    expect(data.itemListElement[1]?.item).toMatch(/^https?:\/\/.+\/services$/);
  });
});

describe("serializeJsonLd()", () => {
  it("escapes < so content cannot close the script tag", () => {
    const out = serializeJsonLd({ name: "</script><b>x" });
    expect(out).not.toContain("</script>");
    expect(JSON.parse(out).name).toBe("</script><b>x");
  });
});
