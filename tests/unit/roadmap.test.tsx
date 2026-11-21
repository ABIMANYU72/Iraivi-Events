import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { Roadmap } from "@/components/weddings-blog/Roadmap";
import {
  ROADMAP_STAGES,
  ROADMAP_STORAGE_KEY,
  allTaskIds,
  tagTone,
} from "@/components/weddings-blog/roadmapData";
import { getAllPosts } from "@/lib/blog";

const KNOWN_TAGS = [
  "FAMILY",
  "PLANNER",
  "FAMILY + PLANNER",
  "PLANNER / FAMILY",
  "FAMILY / PLANNER",
  "PLANNER / HALL TEAM",
  "PLANNER / CATERING TEAM",
];

describe("planning timeline data", () => {
  it("has the seven countdown stages and 59 tasks with unique ids", () => {
    expect(ROADMAP_STAGES.map((s) => s.id)).toEqual([
      "m12-9",
      "m9-6",
      "m6-4",
      "m4-2",
      "m2-1",
      "final-week",
      "wedding-week",
    ]);
    expect(ROADMAP_STAGES.map((s) => s.tasks.length)).toEqual([7, 8, 8, 8, 9, 10, 9]);
    const ids = allTaskIds();
    expect(ids).toHaveLength(59);
    expect(new Set(ids).size).toBe(59);
  });

  it("gives every task one of the agreed owner tags and every stage a risk note", () => {
    for (const stage of ROADMAP_STAGES) {
      expect(stage.risk.length, stage.id).toBeGreaterThan(20);
      for (const task of stage.tasks) expect(KNOWN_TAGS, task.text).toContain(task.tag);
    }
  });

  it("classifies tags for colour", () => {
    expect(tagTone("FAMILY")).toBe("family");
    expect(tagTone("PLANNER / HALL TEAM")).toBe("planner");
    expect(tagTone("FAMILY + PLANNER")).toBe("both");
    expect(tagTone("FAMILY / PLANNER")).toBe("both");
  });

  it("links only to published weddings posts", () => {
    const slugs = new Set(getAllPosts("weddings").map((p) => p.slug));
    for (const stage of ROADMAP_STAGES) {
      for (const link of stage.links ?? []) {
        expect(link.href).toMatch(/^\/weddings\/blog\//);
        expect(slugs.has(link.href.replace("/weddings/blog/", "")), link.href).toBe(true);
      }
    }
  });
});

describe("planning checklist PDF", () => {
  const file = path.join(
    process.cwd(),
    "public",
    "downloads",
    "iraivi-tamil-wedding-planning-checklist.pdf",
  );

  it("is a real A4 PDF with four pages", () => {
    expect(existsSync(file)).toBe(true);
    const bytes = readFileSync(file);
    expect(bytes.subarray(0, 5).toString()).toBe("%PDF-");
    expect(bytes.length).toBeGreaterThan(5000);
    const text = bytes.toString("latin1");
    expect(text.match(/\/Type\s*\/Page(?![s\w])/g)).toHaveLength(4);
    expect(text).toContain("595.28");
  });

  it("is linked from the post", () => {
    const post = getAllPosts("weddings").find(
      (p) => p.slug === "wedding-planning-timeline-12-months",
    );
    expect(post?.pdf?.href).toBe("/downloads/iraivi-tamil-wedding-planning-checklist.pdf");
  });
});

describe("Roadmap component", () => {
  beforeEach(() => window.localStorage.clear());

  it("renders every stage open, with a labelled checkbox per task", () => {
    render(<Roadmap />);
    expect(screen.getAllByRole("checkbox")).toHaveLength(59);
    const toggles = screen.getAllByRole("button", { expanded: true });
    expect(toggles).toHaveLength(7);
    expect(screen.getByText("0 of 59")).toBeInTheDocument();
  });

  it("updates stage and overall progress when a task is ticked, and remembers it", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<Roadmap />);
    await user.click(screen.getByRole("checkbox", { name: /Prepare initial guest estimate/ }));
    expect(screen.getByText("1 of 59")).toBeInTheDocument();
    expect(screen.getByText("1 of 7 completed")).toBeInTheDocument();
    expect(JSON.parse(window.localStorage.getItem(ROADMAP_STORAGE_KEY)!)).toEqual([
      "m12-9:guest-estimate",
    ]);
    unmount();

    render(<Roadmap />);
    expect(await screen.findByText("1 of 59")).toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: /Prepare initial guest estimate/ })).toBeChecked();
  });

  it("collapses and expands stages with aria-expanded", async () => {
    const user = userEvent.setup();
    render(<Roadmap />);
    await user.click(screen.getByRole("button", { name: "Collapse all" }));
    expect(screen.queryAllByRole("button", { expanded: true })).toHaveLength(0);
    const first = screen.getAllByRole("button", { expanded: false })[0]!;
    expect(first).toHaveAttribute("aria-controls");
    await user.click(screen.getByRole("button", { name: "Expand all" }));
    expect(screen.getAllByRole("button", { expanded: true })).toHaveLength(7);
    await user.click(screen.getAllByRole("button", { expanded: true })[0]!);
    expect(screen.getAllByRole("button", { expanded: false })).toHaveLength(1);
  });

  it("asks before resetting, keeps progress on cancel and clears it on confirm", async () => {
    const user = userEvent.setup();
    render(<Roadmap />);
    await user.click(screen.getByRole("checkbox", { name: /Pack ritual items/ }));
    await user.click(screen.getByRole("button", { name: "Reset checklist" }));
    const dialog = screen.getByRole("alertdialog");
    await user.click(within(dialog).getByRole("button", { name: "Keep my progress" }));
    expect(screen.getByText("1 of 59")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Reset checklist" }));
    await user.click(screen.getByRole("button", { name: "Yes, reset" }));
    expect(screen.getByText("0 of 59")).toBeInTheDocument();
    expect(JSON.parse(window.localStorage.getItem(ROADMAP_STORAGE_KEY)!)).toEqual([]);
  });

  it("still works when storage is unavailable", async () => {
    const user = userEvent.setup();
    const original = Storage.prototype.getItem;
    Storage.prototype.getItem = () => {
      throw new Error("blocked");
    };
    try {
      render(<Roadmap />);
      await user.click(screen.getAllByRole("checkbox")[0]!);
      expect(screen.getByText("1 of 59")).toBeInTheDocument();
    } finally {
      Storage.prototype.getItem = original;
    }
  });
});
