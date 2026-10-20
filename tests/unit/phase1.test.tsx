import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { BackToTop } from "@/components/layout/BackToTop";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { HeaderShell } from "@/components/layout/HeaderShell";
import { isActive, NavLinks } from "@/components/layout/NavLinks";
import { StickyCallBar } from "@/components/layout/StickyCallBar";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Button } from "@/components/ui/Button";

let pathname = "/services";
vi.mock("next/navigation", () => ({ usePathname: () => pathname }));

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

const frames: FrameRequestCallback[] = [];

/** Scrolls the window and runs the animation frames the scroll handlers asked for. */
function setScroll(y: number) {
  Object.defineProperty(window, "scrollY", { value: y, configurable: true });
  fireEvent.scroll(window);
  act(() => {
    frames.splice(0).forEach((callback) => callback(0));
  });
}

beforeEach(() => {
  observers.length = 0;
  pathname = "/services";
  window.sessionStorage.clear();
  vi.stubGlobal("IntersectionObserver", FakeObserver);
  frames.length = 0;
  vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => frames.push(cb));
  vi.stubGlobal("cancelAnimationFrame", () => {});
  setScroll(0);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("AnnouncementBar", () => {
  it("shows the message, and dismissing it hides it for the rest of the session", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<AnnouncementBar text="Planning a wedding?" dismissLabel="Close" />);
    expect(screen.getByText("Planning a wedding?")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByText("Planning a wedding?")).not.toBeInTheDocument();
    unmount();
    // a later page in the same session stays closed
    render(<AnnouncementBar text="Planning a wedding?" dismissLabel="Close" />);
    expect(screen.queryByText("Planning a wedding?")).not.toBeInTheDocument();
  });

  it("is remembered per message, and renders nothing without text", () => {
    window.sessionStorage.setItem("announcement-dismissed:Another message", "1");
    const { container, rerender } = render(<AnnouncementBar text="Planning a wedding?" />);
    expect(screen.getByText("Planning a wedding?")).toBeInTheDocument();
    rerender(<AnnouncementBar text="" />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe("navigation", () => {
  it("marks the home item only on the exact path and other items on their sub pages", () => {
    expect(isActive("/", "/", "/")).toBe(true);
    expect(isActive("/", "/services", "/")).toBe(false);
    expect(isActive("/blog", "/blog/a-post", "/")).toBe(true);
    expect(isActive("/weddings", "/weddings/services", "/weddings")).toBe(false);
    expect(isActive("/weddings/services", "/weddings/services/", "/weddings")).toBe(true);
  });

  it("sets aria-current on the active link and renders the sliding underline", () => {
    render(
      <NavLinks
        label="Main navigation"
        items={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
        ]}
      />,
    );
    expect(screen.getByRole("link", { name: "Services" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Home" })).not.toHaveAttribute("aria-current");
    expect(screen.getAllByRole("link")).toHaveLength(2);
  });

  it("shrinks the header after 40px of scrolling by changing a data attribute only", () => {
    const { container } = render(
      <HeaderShell>
        <span>bar</span>
      </HeaderShell>,
    );
    const header = container.querySelector("header") as HTMLElement;
    expect(header).toHaveAttribute("data-scrolled", "false");
    setScroll(41);
    expect(header).toHaveAttribute("data-scrolled", "true");
    setScroll(10);
    expect(header).toHaveAttribute("data-scrolled", "false");
  });
});

describe("floating buttons", () => {
  it("BackToTop is hidden and inert until 800px, then shows", () => {
    render(<BackToTop label="Back to top" />);
    const button = screen.getByLabelText("Back to top");
    expect(button).toHaveAttribute("data-state", "hidden");
    expect(button).toHaveAttribute("inert");
    setScroll(900);
    expect(button).toHaveAttribute("data-state", "shown");
    expect(button).not.toHaveAttribute("inert");
  });

  it("StickyCallBar slides up after 400px and away again while a form is on screen", () => {
    render(
      <>
        <form aria-label="Enquiry" />
        <StickyCallBar
          callLabel="Call"
          callHref="tel:+919962840408"
          whatsappLabel="WhatsApp"
          whatsappHref="https://wa.me/919962840408"
        />
      </>,
    );
    const bar = screen.getByTestId("sticky-call-bar");
    expect(bar).toHaveAttribute("data-state", "hidden");
    setScroll(500);
    expect(bar).toHaveAttribute("data-state", "shown");
    const formObserver = observers.find((o) => o.element?.tagName === "FORM");
    act(() =>
      formObserver?.callback(
        [{ isIntersecting: true, target: formObserver.element } as IntersectionObserverEntry],
        {} as IntersectionObserver,
      ),
    );
    expect(bar).toHaveAttribute("data-state", "hidden");
    expect(bar).toHaveAttribute("inert");
  });

  it("FloatingWhatsApp pulses three times a session, then stops, and has a tooltip", () => {
    const first = render(
      <FloatingWhatsApp
        href="https://wa.me/1"
        label="Chat with us on WhatsApp"
        tooltip="Chat with us"
      />,
    );
    const link = screen.getByRole("link", { name: "Chat with us on WhatsApp" });
    expect(link).toHaveAttribute("data-pulsing", "true");
    expect(link.style.getPropertyValue("--pulses")).toBe("3");
    expect(screen.getByText("Chat with us")).toHaveAttribute("aria-hidden", "true");
    // one pulse counted: two remain on the next page
    fireEvent(link, new Event("animationiteration"));
    first.unmount();
    render(<FloatingWhatsApp href="https://wa.me/1" label="Chat with us on WhatsApp" />);
    expect(screen.getByRole("link").style.getPropertyValue("--pulses")).toBe("2");
  });

  it("FloatingWhatsApp does not pulse once three pulses are done", () => {
    window.sessionStorage.setItem("whatsapp-pulses", "3");
    render(<FloatingWhatsApp href="https://wa.me/1" label="Chat" />);
    expect(screen.getByRole("link")).not.toHaveAttribute("data-pulsing");
  });
});

describe("Button", () => {
  it("adds the sliding arrow, the WhatsApp icon and the light sweep hook", () => {
    render(
      <>
        <Button href="/x" arrow>
          Go
        </Button>
        <Button href="https://wa.me/1" variant="whatsapp">
          Chat
        </Button>
        <Button href="/y" variant="secondary">
          Plain
        </Button>
      </>,
    );
    const go = screen.getByRole("link", { name: "Go" });
    expect(go.querySelector("svg")).not.toBeNull();
    expect(go).toHaveAttribute("data-sweep");
    expect(screen.getByRole("link", { name: "Chat" }).querySelector("svg")).not.toBeNull();
    expect(screen.getByRole("link", { name: "Plain" }).querySelector("svg")).toBeNull();
    expect(screen.getByRole("link", { name: "Plain" })).not.toHaveAttribute("data-sweep");
  });
});

describe("SectionHeader", () => {
  it("renders an optional eyebrow, the title as a heading and a decorative rule", () => {
    const { container } = render(
      <SectionHeader id="h" heading="Two ways we celebrate with you" eyebrow="Our services" />,
    );
    expect(screen.getByText("Our services")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "Two ways we celebrate with you",
    );
    expect(container.querySelector("[aria-hidden='true']")).not.toBeNull();
  });
});

describe("EnquiryForm restyle", () => {
  const options = ["Wedding"];

  it("puts each label after its control so it can float, and keeps it associated", () => {
    render(<EnquiryForm eventTypeOptions={options} source="main-home" />);
    const name = screen.getByLabelText("Your name");
    expect(name).toHaveAttribute("placeholder", " ");
    const label = document.querySelector(`label[for="${name.id}"]`) as HTMLElement;
    expect(name.nextElementSibling).toBe(label);
  });
});

describe("design tokens in the global components", () => {
  function files(dir: string): string[] {
    return readdirSync(dir).flatMap((name) => {
      const full = path.join(dir, name);
      if (statSync(full).isDirectory()) return files(full);
      return /\.(tsx?|css)$/.test(name) ? [full] : [];
    });
  }

  it("uses no hard-coded colours in any component or shared stylesheet", () => {
    const offenders: string[] = [];
    const all = [
      ...files(path.join(process.cwd(), "src", "components")),
      path.join(process.cwd(), "src", "styles", "surfaces.css"),
      path.join(process.cwd(), "src", "styles", "motion.css"),
    ];
    for (const file of all) {
      const text = readFileSync(file, "utf8")
        .replace(/url\(#[^)]*\)/g, "")
        .replace(/href=["']#[^"']*["']/g, "");
      if (/#[0-9a-fA-F]{3,8}\b|\b(?:rgba|hsla?)\(/.test(text)) {
        offenders.push(path.relative(process.cwd(), file));
      }
    }
    expect(offenders).toEqual([]);
  });
});
