import { describe, expect, it } from "vitest";
import { faqCategories, faqs } from "@/content/main/faqs";
import { buildFaqJsonLd } from "@/lib/jsonld/faq";

describe("buildFaqJsonLd()", () => {
  it("builds a FAQPage with one Question per FAQ", () => {
    const data = buildFaqJsonLd(faqs);
    expect(data["@type"]).toBe("FAQPage");
    expect(data.mainEntity).toHaveLength(15);
    expect(data.mainEntity[0]).toEqual({
      "@type": "Question",
      name: "How do I enquire or book?",
      acceptedAnswer: {
        "@type": "Answer",
        text: expect.stringContaining("+91 99628 40408"),
      },
    });
  });

  it("works with a custom list", () => {
    const data = buildFaqJsonLd([
      {
        id: "q",
        category: "general",
        question: { en: "Q?" },
        answer: { en: "A." },
      },
    ]);
    expect(data.mainEntity).toEqual([
      { "@type": "Question", name: "Q?", acceptedAnswer: { "@type": "Answer", text: "A." } },
    ]);
  });
});

describe("faq content", () => {
  it("marks exactly items 1, 2, 3 and 5 as featured", () => {
    const featured = faqs.filter((f) => f.featured).map((f) => f.id);
    expect(featured).toEqual(["q-how-to-enquire", "q-how-early", "q-quote", "q-events"]);
  });

  it("has unique ids and a known category for every FAQ", () => {
    const ids = faqs.map((f) => f.id);
    expect(new Set(ids).size).toBe(ids.length);
    const categories = new Set(faqCategories.map((c) => c.id));
    for (const faq of faqs) expect(categories.has(faq.category)).toBe(true);
  });
});
