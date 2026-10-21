import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { VideoPlayer, type VideoPlayerProps } from "@/components/gallery/VideoPlayer";

const labels = { play: "Play video", watchOnYoutube: "Watch on YouTube" };
const ID = "dQw4w9WgXcQ";
const cover = { src: "/images/video-covers/_youtube/cover.webp", width: 1280, height: 720 };

function player(props: Partial<VideoPlayerProps> = {}) {
  return <VideoPlayer youtubeId={ID} title="Ceremony highlights" labels={labels} {...props} />;
}

describe("VideoPlayer", () => {
  it("shows the cover, the title and the duration with a play button, and no iframe", () => {
    const { container } = render(player({ cover, duration: "2:35" }));
    const button = screen.getByRole("button", { name: "Play video: Ceremony highlights" });
    expect(button.querySelector("img")).toHaveAttribute(
      "src",
      expect.stringContaining("cover.webp"),
    );
    expect(button.querySelector("svg")).not.toBeNull();
    expect(button.querySelector("[data-duration='2:35']")).not.toBeNull();
    expect(screen.getByText("Ceremony highlights")).toBeInTheDocument();
    expect(container.querySelector("iframe")).toBeNull();
    // Nothing from YouTube is in the page before the click
    expect(container.innerHTML).not.toContain("youtube-nocookie");
    expect(container.querySelector("video")).toBeNull();
  });

  it("omits the duration chip when none is set", () => {
    render(player());
    expect(screen.queryByText(/\d:\d\d/)).not.toBeInTheDocument();
  });

  it("draws the ornamental panel, with a working play button, when there is no cover", () => {
    const lotus = render(player());
    expect(lotus.container.querySelector("img")).toBeNull();
    expect(screen.getByRole("button", { name: /Play video/ })).toBeInTheDocument();
    lotus.unmount();
    render(player({ fallback: "sprig" }));
    expect(screen.getByRole("button", { name: /Play video/ })).toBeInTheDocument();
  });

  it("loads the youtube-nocookie iframe with autoplay after a click, and moves focus to it", async () => {
    const user = userEvent.setup();
    const { container } = render(player({ cover }));
    await user.click(screen.getByRole("button", { name: /Play video/ }));
    const iframe = container.querySelector("iframe");
    expect(iframe).not.toBeNull();
    expect(iframe).toHaveAttribute(
      "src",
      `https://www.youtube-nocookie.com/embed/${ID}?autoplay=1&rel=0&playsinline=1&modestbranding=1`,
    );
    expect(iframe).toHaveAttribute("title", "Ceremony highlights");
    expect(iframe).toHaveAttribute(
      "allow",
      "autoplay; encrypted-media; picture-in-picture; fullscreen",
    );
    expect(iframe).toHaveFocus();
    expect(screen.queryByRole("button", { name: /Play video/ })).not.toBeInTheDocument();
  });

  it("starts with Enter and with Space", async () => {
    const user = userEvent.setup();
    const first = render(player());
    screen.getByRole("button", { name: /Play video/ }).focus();
    await user.keyboard("{Enter}");
    expect(first.container.querySelector("iframe")).not.toBeNull();
    first.unmount();

    const second = render(player());
    screen.getByRole("button", { name: /Play video/ }).focus();
    await user.keyboard(" ");
    expect(second.container.querySelector("iframe")).not.toBeNull();
  });

  it("returns the first video to its cover when a second one starts", async () => {
    const user = userEvent.setup();
    render(
      <>
        {player({ title: "First video", cover })}
        {player({ youtubeId: "aaaaaaaaaaa", title: "Second video", cover })}
      </>,
    );
    await user.click(screen.getByRole("button", { name: "Play video: First video" }));
    expect(document.querySelectorAll("iframe")).toHaveLength(1);
    await user.click(screen.getByRole("button", { name: "Play video: Second video" }));
    const frames = document.querySelectorAll("iframe");
    expect(frames).toHaveLength(1);
    expect(frames[0]).toHaveAttribute("title", "Second video");
    expect(screen.getByRole("button", { name: "Play video: First video" })).toBeInTheDocument();
  });

  it("uses a 9:16 box for portrait videos and 16:9 otherwise", () => {
    const portrait = render(player({ portrait: true }));
    expect(portrait.container.firstElementChild).toHaveAttribute("data-ratio", "portrait");
    portrait.unmount();
    const landscape = render(player());
    expect(landscape.container.firstElementChild).toHaveAttribute("data-ratio", "landscape");
  });

  it("links to the video on YouTube in a new tab, safely", () => {
    render(player());
    const link = screen.getByRole("link", { name: /Watch on YouTube/ });
    expect(link).toHaveAttribute("href", `https://www.youtube.com/watch?v=${ID}`);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("loads the cover lazily, or eagerly for the first card", () => {
    const lazy = render(player({ cover }));
    expect(lazy.container.querySelector("img")).toHaveAttribute("loading", "lazy");
    lazy.unmount();
    const eager = render(player({ cover, priority: true }));
    expect(eager.container.querySelector("img")).not.toHaveAttribute("loading", "lazy");
  });

  it("does not request anything from a video host before a click", () => {
    const { container } = render(player({ cover }));
    expect(container.querySelectorAll("iframe, script, video, embed, object")).toHaveLength(0);
    fireEvent.mouseOver(screen.getByRole("button", { name: /Play video/ }));
    expect(container.querySelectorAll("iframe")).toHaveLength(0);
  });
});
