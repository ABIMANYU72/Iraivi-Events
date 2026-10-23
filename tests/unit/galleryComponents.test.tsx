import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Lightbox, type LightboxItem, type LightboxPhoto } from "@/components/gallery/Lightbox";

vi.mock("next/navigation", () => ({ usePathname: () => "/weddings/gallery" }));

const photos: LightboxPhoto[] = [1, 2, 3].map((n) => ({
  src: `/images/p${n}.webp`,
  width: 800,
  height: 600,
  alt: `Photo ${n} alt`,
  caption: `Caption ${n}`,
}));
const labels = {
  open: "Open photo",
  close: "Close",
  previous: "Previous photo",
  next: "Next photo",
};

function Harness({ start = 0, onClose }: { start?: number; onClose?: () => void }) {
  const [index, setIndex] = useState(start);
  return (
    <Lightbox
      photos={photos}
      index={index}
      labels={labels}
      onIndexChange={setIndex}
      onClose={onClose ?? (() => undefined)}
    />
  );
}

describe("Lightbox", () => {
  it("shows the photo, its caption and a counter, and puts focus inside", () => {
    render(<Harness />);
    expect(screen.getByRole("dialog", { name: "Photo 1 alt" })).toBeInTheDocument();
    expect(screen.getByText("Caption 1")).toBeInTheDocument();
    expect(screen.getByTestId("lightbox-counter")).toHaveTextContent("1 / 3");
    expect(screen.getByRole("button", { name: "Close" })).toHaveFocus();
  });

  it("moves with the arrow keys and wraps round", async () => {
    const user = userEvent.setup();
    render(<Harness />);
    await user.keyboard("{ArrowRight}");
    expect(screen.getByTestId("lightbox-counter")).toHaveTextContent("2 / 3");
    await user.keyboard("{ArrowLeft}{ArrowLeft}");
    expect(screen.getByTestId("lightbox-counter")).toHaveTextContent("3 / 3");
    expect(screen.getByRole("dialog", { name: "Photo 3 alt" })).toBeInTheDocument();
  });

  it("moves with the buttons", async () => {
    const user = userEvent.setup();
    render(<Harness />);
    await user.click(screen.getByRole("button", { name: "Next photo" }));
    expect(screen.getByTestId("lightbox-counter")).toHaveTextContent("2 / 3");
    await user.click(screen.getByRole("button", { name: "Previous photo" }));
    expect(screen.getByTestId("lightbox-counter")).toHaveTextContent("1 / 3");
  });

  it("closes on Escape and on the close button", async () => {
    const onClose = vi.fn();
    const user = userEvent.setup();
    render(<Harness onClose={onClose} />);
    await user.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalledTimes(1);
    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it("keeps Tab inside the viewer", async () => {
    const user = userEvent.setup();
    render(<Harness />);
    const close = screen.getByRole("button", { name: "Close" });
    const next = screen.getByRole("button", { name: "Next photo" });
    next.focus();
    await user.tab();
    expect(close).toHaveFocus();
    await user.tab({ shift: true });
    expect(next).toHaveFocus();
  });

  it("swipes on a touch screen", () => {
    render(<Harness />);
    const figure = screen.getByRole("dialog").querySelector("figure")!;
    fireEvent.pointerDown(figure, { pointerType: "touch", clientX: 300 });
    fireEvent.pointerUp(figure, { pointerType: "touch", clientX: 120 });
    expect(screen.getByTestId("lightbox-counter")).toHaveTextContent("2 / 3");
    fireEvent.pointerDown(figure, { pointerType: "touch", clientX: 100 });
    fireEvent.pointerUp(figure, { pointerType: "touch", clientX: 300 });
    expect(screen.getByTestId("lightbox-counter")).toHaveTextContent("1 / 3");
    // A short drag is not a swipe
    fireEvent.pointerDown(figure, { pointerType: "touch", clientX: 100 });
    fireEvent.pointerUp(figure, { pointerType: "touch", clientX: 120 });
    expect(screen.getByTestId("lightbox-counter")).toHaveTextContent("1 / 3");
  });

  it("fetches the next photo ahead of time, hidden from assistive technology", () => {
    render(<Harness />);
    const preload = screen.getByRole("dialog").querySelector('[aria-hidden="true"] img');
    expect(preload).not.toBeNull();
    expect(preload?.getAttribute("src")).toContain("p2.webp");
  });

  it("has no previous and next buttons for a single photo", () => {
    render(
      <Lightbox
        photos={photos.slice(0, 1)}
        index={0}
        labels={labels}
        onIndexChange={() => undefined}
        onClose={() => undefined}
      />,
    );
    expect(screen.queryByRole("button", { name: "Next photo" })).not.toBeInTheDocument();
    expect(screen.getByTestId("lightbox-counter")).toHaveTextContent("1 / 1");
  });
});

describe("Lightbox with videos", () => {
  const video: LightboxItem = {
    kind: "video",
    alt: "Stage walkthrough",
    caption: "Stage walkthrough",
    youtubeId: "DEVFIXTUR21",
    title: "Stage walkthrough",
    portrait: false,
    duration: "1:20",
  };
  const mixed: LightboxItem[] = [photos[0]!, video, photos[2]!];
  const player = {
    labels: { play: "Play video", watchOnYoutube: "Watch on YouTube" },
    fallback: "lotus" as const,
  };

  function Mixed({ start = 1 }: { start?: number }) {
    const [index, setIndex] = useState(start);
    return (
      <Lightbox
        photos={mixed}
        player={player}
        index={index}
        labels={labels}
        onIndexChange={setIndex}
        onClose={() => undefined}
      />
    );
  }

  it("shows a video as its cover with a play button, and no iframe until it is clicked", async () => {
    const user = userEvent.setup();
    const { container } = render(<Mixed />);
    expect(container.querySelector("iframe")).toBeNull();
    const play = screen.getByRole("button", { name: "Play video: Stage walkthrough" });
    await user.click(play);
    const frame = container.querySelector("iframe");
    expect(frame?.getAttribute("src")).toMatch(
      /^https:\/\/www\.youtube-nocookie\.com\/embed\/DEVFIXTUR21\?autoplay=1/,
    );
  });

  it("steps between photos and videos, with one counter", async () => {
    const user = userEvent.setup();
    render(<Mixed start={0} />);
    expect(screen.getByTestId("lightbox-counter")).toHaveTextContent("1 / 3");
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("button", { name: /Play video/ })).toBeInTheDocument();
    await user.keyboard("{ArrowRight}");
    expect(screen.queryByRole("button", { name: /Play video/ })).not.toBeInTheDocument();
    expect(screen.getByTestId("lightbox-counter")).toHaveTextContent("3 / 3");
  });

  it("does not fetch a video ahead as if it were a photo", () => {
    render(<Mixed start={0} />);
    expect(screen.getByRole("dialog").querySelector('[aria-hidden="true"] img')).toBeNull();
  });
});
