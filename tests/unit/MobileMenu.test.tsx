import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { MobileMenu } from "@/components/layout/MobileMenu";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

const props = {
  items: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
  ],
  openLabel: "Open menu",
  closeLabel: "Close menu",
  navLabel: "Mobile navigation",
  callLabel: "Call us",
  callHref: "tel:+919962840408",
  whatsappLabel: "WhatsApp",
  whatsappHref: "https://wa.me/919962840408",
};

describe("MobileMenu", () => {
  it("is closed initially with aria-expanded=false", () => {
    render(<MobileMenu {...props} />);
    expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens, moves focus inside, and exposes the links", async () => {
    const user = userEvent.setup();
    render(<MobileMenu {...props} />);
    await user.click(screen.getByRole("button", { name: "Open menu" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Close menu" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    expect(screen.getByRole("link", { name: "Home" })).toHaveFocus();
    expect(screen.getByRole("link", { name: "Services" })).toHaveAttribute("href", "/services");
  });

  it("closes on Escape and returns focus to the toggle", async () => {
    const user = userEvent.setup();
    render(<MobileMenu {...props} />);
    await user.click(screen.getByRole("button", { name: "Open menu" }));
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Open menu" })).toHaveFocus();
  });

  it("traps focus: Tab from the last control wraps to the first", async () => {
    const user = userEvent.setup();
    render(<MobileMenu {...props} />);
    await user.click(screen.getByRole("button", { name: "Open menu" }));
    screen.getByRole("link", { name: "WhatsApp" }).focus();
    await user.tab();
    expect(screen.getByRole("link", { name: "Home" })).toHaveFocus();
    await user.tab({ shift: true });
    expect(screen.getByRole("link", { name: "WhatsApp" })).toHaveFocus();
  });
});
