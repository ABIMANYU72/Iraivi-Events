import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { InfoBand } from "@/components/sections/InfoBand";
import { NextSteps } from "@/components/sections/NextSteps";
import { PhraseStrip } from "@/components/sections/PhraseStrip";
import { PostEndBand, PostLead, PostToc } from "@/components/sections/PostParts";
import { about } from "@/content/main/about";
import { blogContent } from "@/content/main/blog";
import { contactPage } from "@/content/main/contact";
import { errorContent } from "@/content/main/errors";
import { faqs } from "@/content/main/faqs";
import { home } from "@/content/main/home";
import { layoutContent } from "@/content/main/layout";
import { privacy } from "@/content/main/privacy";
import { services } from "@/content/main/services";
import { milestoneLayout } from "@/content/milestone/layout";
import { milestoneCompare, milestoneDistance, milestoneMoments } from "@/content/milestone/home";
import { gallery } from "@/content/milestone/gallery";
import { weddingsLayout } from "@/content/weddings/layout";
import { weddingsHome } from "@/content/weddings/home";
import { getAllPosts, type BlogZone } from "@/lib/blog";
import { extractHeadings, slugifyHeading } from "@/lib/headings";
import { t } from "@/lib/utils";

describe("docs/Content.md copy", () => {
  it("has the global announcement bar text for each zone", () => {
    expect(t(layoutContent.announcement)).toBe(
      "Planning a celebration? Call or WhatsApp +91 99628 40408.",
    );
    expect(t(milestoneLayout.announcement)).toBe(
      "Planning a 60th, 70th or 80th ceremony at Thirukkadaiyur? Call +91 99628 40408.",
    );
    expect(t(weddingsLayout.announcement)).toBe(
      "Planning a wedding? Call or WhatsApp us and we will help you begin.",
    );
  });

  it("has the 404 and error copy", () => {
    expect(t(errorContent.notFound.title)).toBe("This page could not be found");
    expect(t(errorContent.notFound.homeButton)).toBe("Go to home");
    expect(t(errorContent.error.title)).toBe("Something went wrong");
    expect(t(errorContent.callButton)).toBe("Call us");
  });

  it("has the Zone 1 home sections", () => {
    expect(home.promise.phrases.map((p) => t(p))).toEqual([
      "Listen first",
      "Plan clearly",
      "Coordinate calmly",
      "Celebrate together",
    ]);
    expect(home.cares.items).toHaveLength(6);
    expect(home.approach.notes).toHaveLength(3);
    expect(home.zones.cards.every((card) => card.list.length === 3)).toBe(true);
  });

  it("has the Zone 1 services, about and contact additions", () => {
    expect(services.cards.map((card) => t(card.bestFor))).toEqual([
      "Best for: families honouring parents or grandparents.",
      "Best for: families planning an engagement, wedding or reception.",
    ]);
    expect(t(services.compare.heading)).toBe("Which one is right for you?");
    expect(about.journey.steps).toHaveLength(3);
    expect(about.promise.items).toHaveLength(4);
    expect(about.team.members).toHaveLength(0);
    expect(contactPage.next.steps).toHaveLength(3);
    expect(t(privacy.summary)).toMatch(/^In short:/);
  });

  it("has the three new Zone 1 FAQs", () => {
    const ids = faqs.map((faq) => faq.id);
    expect(ids).toEqual(expect.arrayContaining(["q-visit", "q-language", "q-small"]));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("only uses real gallery captions for the Zone 2 moments and comparison", () => {
    const captions = new Set(gallery.map((entry) => t(entry.caption)));
    for (const caption of milestoneMoments.captions) expect(captions.has(caption)).toBe(true);
    for (const group of [milestoneCompare.basic, milestoneCompare.premium]) {
      for (const chip of group.chips) expect(captions.has(t(chip))).toBe(true);
    }
    expect(milestoneDistance.steps).toHaveLength(3);
  });

  it("has the Zone 3 additions", () => {
    expect(weddingsHome.styles.items).toHaveLength(3);
    expect(weddingsHome.planningNotes.items).toHaveLength(7);
  });

  it("gives every blog post a one-sentence lead line", () => {
    for (const zone of ["main", "milestone", "weddings"] as BlogZone[]) {
      const posts = getAllPosts(zone);
      expect(posts).toHaveLength(4);
      for (const post of posts) expect(post.lead, `${zone}/${post.slug}`).toBeTruthy();
    }
  });
});

describe("InfoBand", () => {
  it("renders nothing when it has no content, so unfilled sections hide", () => {
    const { container } = render(<InfoBand section="z1.about.team" id="x" heading="Our team" />);
    expect(container).toBeEmptyDOMElement();
  });

  it("marks the section with its Content.md id and renders its blocks", () => {
    const { container } = render(
      <InfoBand
        section="z3.home.planning-notes"
        id="notes"
        heading="Things we help you think through"
        notes={["Venue and guest numbers", "The day's schedule"]}
        actions={[{ label: "See how we can help", href: "/weddings/services" }]}
      />,
    );
    expect(container.querySelector('[data-section="z3.home.planning-notes"]')).not.toBeNull();
    expect(screen.getByRole("heading", { name: "Things we help you think through" })).toBeVisible();
    expect(screen.getByText("The day's schedule")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "See how we can help" })).toHaveAttribute(
      "href",
      "/weddings/services",
    );
  });
});

describe("small section components", () => {
  it("PhraseStrip and NextSteps hide when empty", () => {
    const strip = render(<PhraseStrip section="z1.home.promise" phrases={[]} />);
    expect(strip.container).toBeEmptyDOMElement();
    const next = render(<NextSteps section="x" id="n" heading="What happens next" steps={[]} />);
    expect(next.container).toBeEmptyDOMElement();
  });

  it("AnnouncementBar renders its text, or nothing when the text is empty", () => {
    const filled = render(<AnnouncementBar text="Planning a wedding?" />);
    expect(screen.getByText("Planning a wedding?")).toBeInTheDocument();
    filled.unmount();
    const empty = render(<AnnouncementBar text="" />);
    expect(empty.container).toBeEmptyDOMElement();
  });

  it("PostLead and PostToc hide when there is nothing to show", () => {
    expect(render(<PostLead />).container).toBeEmptyDOMElement();
    expect(render(<PostToc source={"No headings here."} />).container).toBeEmptyDOMElement();
  });

  it("PostToc lists the ## headings with matching anchors", () => {
    render(<PostToc source={"Intro\n\n## Before the day\n\ntext\n\n## **Day-of** tasks\n"} />);
    expect(screen.getByRole("heading", { name: t(blogContent.tocHeading) })).toBeVisible();
    expect(screen.getByRole("link", { name: "Before the day" })).toHaveAttribute(
      "href",
      "#before-the-day",
    );
    expect(screen.getByRole("link", { name: "Day-of tasks" })).toHaveAttribute(
      "href",
      "#day-of-tasks",
    );
  });

  it("PostEndBand has the call and enquiry links", () => {
    render(<PostEndBand enquiryHref="/#enquiry" />);
    expect(screen.getByTestId("post-cta")).toHaveTextContent(
      "Ready to plan? Call +91 99628 40408 or send an enquiry.",
    );
    expect(screen.getByRole("link", { name: "send an enquiry" })).toHaveAttribute(
      "href",
      "/#enquiry",
    );
  });
});

describe("headings", () => {
  it("slugifies headings", () => {
    expect(slugifyHeading("Before the day")).toBe("before-the-day");
    expect(slugifyHeading("Food & drink")).toBe("food-and-drink");
  });

  it("numbers repeated headings and ignores code blocks", () => {
    const source = "## Plan\n\n```\n## not a heading\n```\n\n## Plan\n";
    expect(extractHeadings(source).map((heading) => heading.id)).toEqual(["plan", "plan-2"]);
  });
});
