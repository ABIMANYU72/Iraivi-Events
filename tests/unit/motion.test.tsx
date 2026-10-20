import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  Counter,
  DrawPath,
  FloatLoop,
  Marquee,
  Parallax,
  Reveal,
  SplitHeading,
  Stagger,
  Tilt,
} from "@/components/motion";

type Observer = { callback: IntersectionObserverCallback; element?: Element };
const observers: Observer[] = [];

class FakeObserver {
  private readonly entry: Observer;
  constructor(callback: IntersectionObserverCallback) {
    this.entry = { callback };
    observers.push(this.entry);
  }
  observe(element: Element) {
    this.entry.element = element;
  }
  disconnect() {}
  unobserve() {}
  takeRecords() {
    return [];
  }
}

/** Pretend the browser matches these media queries (substring match on the query text). */
function mockMedia(matching: string[]) {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: matching.some((part) => query.includes(part)),
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
}

/** Places every element far below the fold, so effects treat it as not yet visible. */
function belowTheFold() {
  vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue({
    top: 5000,
    bottom: 5100,
    left: 0,
    right: 100,
    width: 100,
    height: 100,
    x: 0,
    y: 5000,
    toJSON: () => ({}),
  });
}

function scrollIntoView() {
  act(() => {
    for (const observer of observers) {
      observer.callback(
        [{ isIntersecting: true, target: observer.element } as IntersectionObserverEntry],
        {} as IntersectionObserver,
      );
    }
  });
}

beforeEach(() => {
  observers.length = 0;
  vi.stubGlobal("IntersectionObserver", FakeObserver);
  mockMedia([]);
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("Reveal", () => {
  it("renders its content visible, so nothing depends on JavaScript to be seen", () => {
    render(
      <Reveal>
        <p>Hello</p>
      </Reveal>,
    );
    expect(screen.getByText("Hello").parentElement).toHaveAttribute("data-state", "visible");
  });

  it("hides an element below the fold and shows it when it scrolls into view", () => {
    belowTheFold();
    render(
      <Reveal direction="left" delay={140}>
        <p>Later</p>
      </Reveal>,
    );
    const wrapper = screen.getByText("Later").parentElement as HTMLElement;
    expect(wrapper).toHaveAttribute("data-state", "hidden");
    expect(wrapper).toHaveAttribute("data-direction", "left");
    expect(wrapper.style.getPropertyValue("--reveal-delay")).toBe("140ms");
    scrollIntoView();
    expect(wrapper).toHaveAttribute("data-state", "shown");
  });

  it("never hides anything with reduced motion", () => {
    mockMedia(["prefers-reduced-motion"]);
    belowTheFold();
    render(
      <Reveal>
        <p>Always here</p>
      </Reveal>,
    );
    expect(screen.getByText("Always here").parentElement).toHaveAttribute("data-state", "visible");
  });

  it("leaves an element that is already on screen alone", () => {
    render(
      <Reveal>
        <p>Above the fold</p>
      </Reveal>,
    );
    expect(screen.getByText("Above the fold").parentElement).toHaveAttribute(
      "data-state",
      "visible",
    );
  });
});

describe("Stagger", () => {
  it("delays each child by 70 ms more than the one before and keeps list markup valid", () => {
    const { container } = render(
      <Stagger as="ul" itemAs="li">
        <span>One</span>
        <span>Two</span>
        <span>Three</span>
      </Stagger>,
    );
    const items = Array.from(container.querySelectorAll("ul > li")) as HTMLElement[];
    expect(items).toHaveLength(3);
    expect(items.map((item) => item.style.getPropertyValue("--reveal-delay"))).toEqual([
      "0ms",
      "70ms",
      "140ms",
    ]);
  });
});

describe("Counter", () => {
  it("shows the final value to everyone, and the visual copy is hidden from assistive technology", () => {
    const { container } = render(<Counter to={250} suffix="+" />);
    expect(screen.getByText("250+", { selector: "[aria-hidden='true']" })).toBeInTheDocument();
    // the visually hidden copy is what a screen reader reads
    expect(container.textContent).toBe("250+250+");
  });

  it("stays on the final value with reduced motion", () => {
    mockMedia(["prefers-reduced-motion"]);
    belowTheFold();
    render(<Counter to={15} suffix="+" />);
    expect(screen.getByText("15+", { selector: "[aria-hidden='true']" })).toBeInTheDocument();
  });
});

describe("SplitHeading", () => {
  it("keeps the words in order inside one heading", () => {
    render(<SplitHeading level={2}>Celebrations planned with care</SplitHeading>);
    const heading = screen.getByRole("heading", { level: 2 });
    expect(heading).toHaveTextContent("Celebrations planned with care");
    expect(heading.querySelectorAll("span")).toHaveLength(4);
    expect(heading).toHaveAttribute("data-split", "words");
  });

  it("falls back to a plain fade past twelve words", () => {
    const long = Array.from({ length: 13 }, (_, i) => `word${i}`).join(" ");
    render(<SplitHeading level={2}>{long}</SplitHeading>);
    const heading = screen.getByRole("heading", { level: 2 });
    expect(heading).toHaveAttribute("data-split", "fade");
    expect(heading.querySelectorAll("span")).toHaveLength(0);
  });
});

describe("Marquee", () => {
  it("keeps one real list and a hidden, inert copy for the seamless loop", () => {
    const { container } = render(
      <Marquee label="Photos">
        <span>First</span>
        <span>Second</span>
      </Marquee>,
    );
    const lists = container.querySelectorAll("ul");
    expect(lists).toHaveLength(2);
    expect(screen.getByRole("list", { name: "Photos" })).toBeInTheDocument();
    expect(lists[1]).toHaveAttribute("aria-hidden", "true");
    expect(lists[1]).toHaveAttribute("inert");
    expect(screen.getAllByText("First")).toHaveLength(2);
  });

  it("renders nothing without items", () => {
    const { container } = render(<Marquee label="Empty">{[]}</Marquee>);
    expect(container).toBeEmptyDOMElement();
  });
});

describe("DrawPath", () => {
  it("draws one normalised path per line and hides from assistive technology", () => {
    const { container } = render(
      <DrawPath viewBox="0 0 10 10" paths={["M0 0L10 10", "M0 10L10 0"]} />,
    );
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("aria-hidden", "true");
    const paths = container.querySelectorAll("path");
    expect(paths).toHaveLength(2);
    expect(paths[0]).toHaveAttribute("pathLength", "1");
  });
});

describe("FloatLoop", () => {
  it("keeps the bob within 6 to 10 px and 6 to 9 seconds", () => {
    const { container } = render(
      <FloatLoop distance={40} seconds={1}>
        <span>x</span>
      </FloatLoop>,
    );
    const element = container.firstElementChild as HTMLElement;
    expect(element.style.getPropertyValue("--float-distance")).toBe("10px");
    expect(element.style.getPropertyValue("--float-seconds")).toBe("6s");
  });
});

describe("Parallax and Tilt", () => {
  it("render a plain wrapper without a mouse, on a desktop screen, or with reduced motion", () => {
    render(
      <>
        <Parallax className="p">
          <span>layer</span>
        </Parallax>
        <Tilt className="t">
          <span>card</span>
        </Tilt>
      </>,
    );
    expect(screen.getByText("layer").parentElement?.className).toBe("p");
    // the tilt wrapper keeps its own class and never gets a transform
    expect(screen.getByText("card").parentElement?.className).toContain("t");
    expect(screen.getByText("layer").parentElement?.getAttribute("style")).toBeNull();
  });

  it("stay plain with reduced motion even on a desktop with a mouse", () => {
    mockMedia(["prefers-reduced-motion", "hover: hover", "min-width"]);
    render(
      <Tilt>
        <span>card</span>
      </Tilt>,
    );
    expect(screen.getByText("card").parentElement?.getAttribute("style")).toBeNull();
  });
});
