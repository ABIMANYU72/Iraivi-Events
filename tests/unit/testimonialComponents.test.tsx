import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CaseStudyMediaLinks } from "@/components/gallery/CaseStudyMediaLinks";
import { ReadMore } from "@/components/gallery/ReadMore";
import { ShowMoreList } from "@/components/gallery/ShowMoreList";
import { TestimonialCard, type TestimonialCardLabels } from "@/components/gallery/TestimonialCard";
import { TestimonialsView } from "@/components/gallery/TestimonialsView";
import { zoneLooks } from "@/components/gallery/zones";
import type { ResolvedTestimonial } from "@/lib/media/testimonials";

vi.mock("next/navigation", () => ({ usePathname: () => "/weddings/testimonials" }));

const labels: TestimonialCardLabels = {
  readMore: "Read more",
  readLess: "Read less",
  viewExperience: "View their experience",
  sample: "Sample",
  photoAlt: "Photo of the family",
  player: { play: "Play video", watchOnYoutube: "Watch on YouTube" },
};

function item(patch: Partial<ResolvedTestimonial> = {}): ResolvedTestimonial {
  return {
    id: "the-family",
    zone: "weddings",
    name: { en: "The family" },
    eventType: { en: "Wedding" },
    quote: { en: "A short quote." },
    consentGiven: true,
    isSample: false,
    ...patch,
  };
}
const video = {
  id: "v",
  title: { en: "The family speaks" },
  youtubeId: "dQw4w9WgXcQ",
  portrait: false,
  duration: "1:20",
  coverKind: "none" as const,
};
const photo = { src: "/images/testimonials/weddings/f.webp", width: 600, height: 600 };

describe("TestimonialCard", () => {
  it("video variant: a cover with a play button, no iframe, and the words beside it", () => {
    const { container } = render(
      <TestimonialCard
        item={item({ video })}
        look={zoneLooks.weddings}
        labels={labels}
        index={0}
      />,
    );
    expect(
      screen.getByRole("button", { name: "Play video: The family speaks" }),
    ).toBeInTheDocument();
    expect(container.querySelector("iframe")).toBeNull();
    expect(screen.getByText("A short quote.")).toBeInTheDocument();
    expect(screen.getByText("The family")).toBeInTheDocument();
    expect(screen.getByText("Wedding")).toBeInTheDocument();
    expect(container.querySelector("article")).toHaveAttribute("data-media", "video");
  });

  it("video variant: a portrait video gets the 9:16 frame", () => {
    const { container } = render(
      <TestimonialCard
        item={item({ video: { ...video, portrait: true } })}
        look={zoneLooks.milestone}
        labels={labels}
        index={0}
      />,
    );
    expect(container.querySelector('[data-portrait="true"]')).not.toBeNull();
    expect(container.querySelector('[data-ratio="portrait"]')).not.toBeNull();
  });

  it("photo variant: the photo with a quote badge and no play button", () => {
    const { container } = render(
      <TestimonialCard item={item({ photo })} look={zoneLooks.main} labels={labels} index={1} />,
    );
    expect(screen.getByRole("img", { name: "Photo of the family" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Play video/ })).not.toBeInTheDocument();
    expect(container.querySelector("article")).toHaveAttribute("data-media", "photo");
    expect(container.querySelector("article")).toHaveAttribute("data-flip", "true");
  });

  it("text-only variant: an ornamental panel with no image and no button", () => {
    const { container } = render(
      <TestimonialCard item={item()} look={zoneLooks.weddings} labels={labels} index={0} />,
    );
    expect(container.querySelector("img")).toBeNull();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(container.querySelector("article")).toHaveAttribute("data-media", "none");
  });

  it("shows the project button only when given a link", () => {
    const { rerender } = render(
      <TestimonialCard
        item={item()}
        look={zoneLooks.weddings}
        labels={labels}
        index={0}
        projectHref="/weddings/ourworks/sample-family-wedding"
      />,
    );
    expect(screen.getByRole("link", { name: "View their experience" })).toHaveAttribute(
      "href",
      "/weddings/ourworks/sample-family-wedding",
    );
    rerender(<TestimonialCard item={item()} look={zoneLooks.weddings} labels={labels} index={0} />);
    expect(screen.queryByRole("link", { name: "View their experience" })).not.toBeInTheDocument();
  });

  it("shows the place, a Sample badge and the story toggle when they exist", () => {
    render(
      <TestimonialCard
        item={item({
          place: { en: "Mayiladuthurai" },
          isSample: true,
          story: { en: "The long story." },
        })}
        look={zoneLooks.weddings}
        labels={labels}
        index={0}
      />,
    );
    expect(screen.getByText("Mayiladuthurai")).toBeInTheDocument();
    expect(screen.getByText("Sample")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Read more" })).toBeInTheDocument();
  });
});

describe("ReadMore", () => {
  it("opens and closes the story, with the right aria state", async () => {
    const user = userEvent.setup();
    render(<ReadMore story="The long story." labels={{ more: "Read more", less: "Read less" }} />);
    const toggle = screen.getByRole("button", { name: "Read more" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByText("The long story.")).not.toBeVisible();
    await user.click(toggle);
    expect(screen.getByRole("button", { name: "Read less" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    expect(screen.getByText("The long story.")).toBeVisible();
    await user.click(screen.getByRole("button", { name: "Read less" }));
    expect(screen.getByText("The long story.")).not.toBeVisible();
  });

  it("works from the keyboard", async () => {
    const user = userEvent.setup();
    render(<ReadMore story="Story." labels={{ more: "Read more", less: "Read less" }} />);
    screen.getByRole("button", { name: "Read more" }).focus();
    await user.keyboard("{Enter}");
    expect(screen.getByText("Story.")).toBeVisible();
  });
});

describe("ShowMoreList", () => {
  const ids = Array.from({ length: 8 }, (_, i) => `card-${i + 1}`);
  const cards = ids.map((id) => <p key={id}>{`Content ${id}`}</p>);

  afterEach(() => {
    window.location.hash = "";
  });

  it("shows the first six and keeps the rest hidden behind Show more", async () => {
    const user = userEvent.setup();
    render(
      <ShowMoreList ids={ids} label="Cards" showMore="Show more">
        {cards}
      </ShowMoreList>,
    );
    expect(screen.getByText("Content card-6")).toBeVisible();
    expect(screen.getByText("Content card-7")).not.toBeVisible();
    await user.click(screen.getByRole("button", { name: "Show more" }));
    expect(screen.getByText("Content card-8")).toBeVisible();
    expect(screen.queryByRole("button", { name: "Show more" })).not.toBeInTheDocument();
  });

  it("is keyboard accessible", async () => {
    const user = userEvent.setup();
    render(
      <ShowMoreList ids={ids} label="Cards" showMore="Show more">
        {cards}
      </ShowMoreList>,
    );
    screen.getByRole("button", { name: "Show more" }).focus();
    await user.keyboard("{Enter}");
    expect(screen.getByText("Content card-7")).toBeVisible();
  });

  it("has no button when everything fits", () => {
    render(
      <ShowMoreList ids={ids.slice(0, 4)} label="Cards" showMore="Show more">
        {cards.slice(0, 4)}
      </ShowMoreList>,
    );
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("gives each card its id for #links", () => {
    render(
      <ShowMoreList ids={ids} label="Cards" showMore="Show more">
        {cards}
      </ShowMoreList>,
    );
    expect(document.getElementById("card-3")).not.toBeNull();
  });

  it("opens the list when the address points at a hidden card", () => {
    window.location.hash = "#card-8";
    render(
      <ShowMoreList ids={ids} label="Cards" showMore="Show more">
        {cards}
      </ShowMoreList>,
    );
    expect(screen.getByText("Content card-8")).toBeVisible();
    expect(screen.queryByRole("button", { name: "Show more" })).not.toBeInTheDocument();
  });
});

describe("TestimonialsView", () => {
  const sections = {
    hero: "z3.testimonials.hero",
    filter: "z3.testimonials.filter",
    list: "z3.testimonials.list",
    empty: "z3.testimonials.empty",
  };
  const base = { zone: "weddings" as const, intro: { en: "Intro" }, sections };

  it("shows the empty state with Call and WhatsApp when there are none", () => {
    render(<TestimonialsView {...base} items={[]} query={{ event: "all", zone: "all" }} />);
    expect(screen.getByText("Family stories will appear here soon.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Call Now" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "WhatsApp us" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: "Testimonials" })).toBeInTheDocument();
  });

  it("links 'View their experience' to the project, only for a visible work, in the item's own zone", () => {
    render(
      <TestimonialsView
        {...base}
        items={[
          item({ id: "with-work", workSlug: "sample-family-wedding" }),
          item({ id: "no-work" }),
          item({ id: "hidden-work", workSlug: "sample-60th-wedding-ceremony" }),
        ]}
        query={{ event: "all", zone: "all" }}
      />,
    );
    const links = screen.getAllByRole("link", { name: "View their experience" });
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAttribute("href", "/weddings/ourworks/sample-family-wedding");
  });

  it("has no star ratings, counts or Review markup", () => {
    const { container } = render(
      <TestimonialsView {...base} items={[item()]} query={{ event: "all", zone: "all" }} />,
    );
    expect(container.innerHTML).not.toMatch(/aggregateRating|ratingValue|itemtype=.*Review|★/);
    expect(container.querySelector('script[type="application/ld+json"]')).toBeNull();
  });

  it("builds the filter from the data and keeps it in the URL", () => {
    render(
      <TestimonialsView
        {...base}
        items={[item(), item({ id: "b", eventType: { en: "Engagement" } })]}
        query={{ event: "all", zone: "all" }}
      />,
    );
    const filter = screen.getByRole("navigation", { name: "Show one kind of celebration" });
    expect(
      filter.querySelector('a[href="/weddings/testimonials?event=engagement"]'),
    ).not.toBeNull();
  });

  it("hides the event filter when there is only one event type", () => {
    render(
      <TestimonialsView
        {...base}
        items={[item(), item({ id: "b" })]}
        query={{ event: "all", zone: "all" }}
      />,
    );
    expect(
      screen.queryByRole("navigation", { name: "Show one kind of celebration" }),
    ).not.toBeInTheDocument();
  });
});

describe("CaseStudyMediaLinks", () => {
  it("shows nothing when there is no album and no testimonial", () => {
    const { container } = render(
      <CaseStudyMediaLinks zone="weddings" study={{ slug: "nothing-here", zone: "weddings" }} />,
    );
    expect(container).toBeEmptyDOMElement();
  });

  it("shows both links when an album and a testimonial belong to the case study", async () => {
    vi.resetModules();
    vi.doMock("@/lib/media/albums", async (original) => {
      const real = await original<typeof import("@/lib/media/albums")>();
      return {
        ...real,
        getAlbumForWork: () => ({ zone: "weddings", slug: "the-album" }),
      };
    });
    vi.doMock("@/lib/media/testimonials", async (original) => {
      const real = await original<typeof import("@/lib/media/testimonials")>();
      return { ...real, getTestimonialForWork: () => ({ id: "the-family" }) };
    });
    const { CaseStudyMediaLinks: Links } = await import("@/components/gallery/CaseStudyMediaLinks");
    render(<Links zone="main" study={{ slug: "x", zone: "weddings" }} />);
    expect(screen.getByRole("link", { name: "View the full gallery" })).toHaveAttribute(
      "href",
      "/weddings/gallery/the-album",
    );
    expect(screen.getByRole("link", { name: "Read their testimonial" })).toHaveAttribute(
      "href",
      "/testimonials#the-family",
    );
    vi.doUnmock("@/lib/media/albums");
    vi.doUnmock("@/lib/media/testimonials");
    vi.resetModules();
  });
});
