import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { BlogHub, type HubPost } from "@/components/blog-hub/BlogHub";
import { BlogHubHero } from "@/components/blog-hub/BlogHubHero";
import { blogHub } from "@/content/main/blogHub";

const post = (over: Partial<HubPost>): HubPost => ({
  href: "/x",
  title: "Title",
  description: "Description",
  dateLabel: "1 January 2026",
  isoDate: "2026-01-01",
  readingLabel: "5 min read",
  zone: "weddings",
  zoneLabel: "Weddings",
  category: "Planning",
  ...over,
});

const posts: HubPost[] = [
  post({ href: "/weddings/blog/a", title: "Choosing a wedding venue", category: "Venues" }),
  post({ href: "/weddings/blog/b", title: "Wedding budget guide", category: "Budget" }),
  post({
    href: "/60th/blog/c",
    title: "Understanding the homams",
    description: "Ayush and Navagraha homam",
    zone: "milestone",
    zoneLabel: "Milestone ceremonies",
    category: "Ceremonies",
  }),
];

function renderHub() {
  return render(
    <BlogHub
      posts={posts}
      zoneLabels={{ milestone: "Milestone ceremonies", weddings: "Weddings" }}
      searchLabel="Search the guides"
      searchPlaceholder="Try venue"
      noResults="No guides match that search."
    />,
  );
}

describe("BlogHub", () => {
  it("shows every guide from both zones, linked to its own route", () => {
    renderHub();
    expect(screen.getAllByRole("article")).toHaveLength(3);
    expect(screen.getByRole("link", { name: "Understanding the homams" })).toHaveAttribute(
      "href",
      "/60th/blog/c",
    );
    expect(screen.getByText(/Showing/)).toHaveTextContent("Showing 3 of 3 guides");
  });

  it("filters by zone and by topic", async () => {
    const user = userEvent.setup();
    renderHub();
    await user.click(screen.getByRole("button", { name: /^Milestone ceremonies/ }));
    expect(screen.getAllByRole("article")).toHaveLength(1);
    await user.click(screen.getByRole("button", { name: /^All guides/ }));
    await user.click(screen.getByRole("button", { name: /^Budget/ }));
    expect(screen.getAllByRole("article")).toHaveLength(1);
    expect(screen.getByRole("link", { name: "Wedding budget guide" })).toBeInTheDocument();
  });

  it("searches titles, descriptions and shows a message when nothing matches", async () => {
    const user = userEvent.setup();
    renderHub();
    const box = screen.getByRole("searchbox", { name: "Search the guides" });
    await user.type(box, "navagraha");
    expect(screen.getAllByRole("article")).toHaveLength(1);
    await user.clear(box);
    await user.type(box, "zzz");
    expect(screen.queryAllByRole("article")).toHaveLength(0);
    expect(screen.getByText("No guides match that search.")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Clear search" }));
    expect(screen.getAllByRole("article")).toHaveLength(3);
  });
});

describe("BlogHubHero", () => {
  it("has one H1 and a door per zone with its count and first read", () => {
    render(
      <BlogHubHero
        eyebrow="Journal"
        title="Guides for every celebration"
        intro="Intro"
        total={17}
        doors={[
          {
            zone: "milestone",
            ...blogHub.zones.milestone,
            count: 11,
            startHref: "/60th/blog/a",
            startTitle: "Start with this",
          },
          { zone: "weddings", ...blogHub.zones.weddings, count: 6 },
        ]}
      />,
    );
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    const milestone = screen
      .getByRole("heading", { name: "Milestone ceremonies" })
      .closest("article")!;
    expect(within(milestone).getByText("11")).toBeInTheDocument();
    expect(within(milestone).getByRole("link", { name: /Start with this/ })).toHaveAttribute(
      "href",
      "/60th/blog/a",
    );
    expect(
      within(milestone).getByRole("link", { name: /Browse milestone ceremonies/ }),
    ).toHaveAttribute("href", "#zone-milestone");
  });
});
