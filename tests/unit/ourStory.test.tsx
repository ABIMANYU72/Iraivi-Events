import { render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { OurStory } from "@/components/about/OurStory";
import { buildBranch, readingState } from "@/components/about/storyBranch";
import { ourStory } from "@/content/main/ourStory";
import { t } from "@/lib/utils";

const props = {
  section: "z1.about.story",
  anchor: "our-story",
  eyebrow: t(ourStory.eyebrow),
  heading: t(ourStory.heading),
  intro: t(ourStory.intro),
  chapters: ourStory.chapters.map((c) => ({ title: t(c.title), text: c.text.map((p) => t(p)) })),
};

describe("OurStory", () => {
  it("sends every chapter from the server with nothing dimmed or hidden", () => {
    const html = renderToString(<OurStory {...props} />);
    expect(html).toContain('id="our-story"');
    expect(html).not.toMatch(/data-(enhanced|active|shown|motion)/);
    expect(html).not.toContain("\u2014");
  });

  it("is an ordered list of five chapters, each with its own heading", () => {
    const { container } = render(<OurStory {...props} />);
    expect(container.querySelectorAll("ol > li")).toHaveLength(5);
    expect(screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual(
      props.chapters.map((c) => c.title),
    );
  });
});

describe("the reading line", () => {
  // Five chapters 300px tall, 96px of section below the list, an 800px window
  const centres = [150, 450, 750, 1050, 1350];
  const at = (listTop: number) =>
    readingState({
      centres,
      height: 1500,
      listTop,
      sectionBottom: listTop + 1596,
      viewport: 800,
      focusRatio: 0.45,
    });

  it("starts on the first chapter and gives every chapter a turn, ending on the last", () => {
    const seen: number[] = [];
    let reach = 0;
    for (let listTop = 700; listTop >= -900; listTop -= 10) {
      const state = at(listTop);
      if (seen.at(-1) !== state.active) seen.push(state.active);
      expect(state.reach).toBeGreaterThanOrEqual(reach);
      reach = state.reach;
    }
    expect(seen).toEqual([0, 1, 2, 3, 4]);
    expect(reach).toBe(1500);
  });

  it("lights the last chapter when the section's bottom is reached", () => {
    expect(at(800 - 1596)).toEqual({ active: 4, reach: 1500 });
  });
});

describe("buildBranch", () => {
  it("passes through each node, thins towards the end and keeps leaves clear of nodes", () => {
    const nodes = [
      { x: 34, y: 200 },
      { x: 58, y: 600 },
    ];
    const branch = buildBranch(
      nodes,
      { centre: 46, height: 800 },
      { leaves: 7, thick: 6, thin: 2 },
    );
    const path = branch.pieces.map((piece) => piece.d).join(" ");
    expect(path.startsWith("M46 0")).toBe(true);
    expect(path).toContain("L34 200");
    expect(path).toContain("L58 600");
    expect(path.endsWith("L46 800")).toBe(true);
    expect(branch.pieces[0]!.width).toBeGreaterThan(branch.pieces.at(-1)!.width);
    expect(branch.leaves).toHaveLength(7);
    for (const leaf of branch.leaves) {
      expect(nodes.every((node) => Math.abs(node.y - leaf.y) > 20)).toBe(true);
    }
  });
});
