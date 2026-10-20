import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { Accordion } from "@/components/ui/Accordion";

const items = [
  { id: "one", title: "First question", content: <p>First answer</p> },
  { id: "two", title: "Second question", content: <p>Second answer</p> },
];

describe("Accordion", () => {
  beforeEach(() => {
    window.location.hash = "";
  });

  it("starts collapsed with correct aria", () => {
    render(<Accordion items={items} />);
    const trigger = screen.getByRole("button", { name: "First question" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText("First answer")).not.toBeVisible();
  });

  it("toggles on click and by keyboard", async () => {
    const user = userEvent.setup();
    render(<Accordion items={items} />);
    const trigger = screen.getByRole("button", { name: "First question" });
    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("First answer")).toBeVisible();
    trigger.focus();
    await user.keyboard("{Enter}");
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("opens the item matching the URL hash when syncing", async () => {
    window.location.hash = "#two";
    render(<Accordion items={items} syncWithHash />);
    expect(await screen.findByRole("button", { name: "Second question" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
  });
});
