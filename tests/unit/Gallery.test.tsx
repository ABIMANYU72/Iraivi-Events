import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Gallery } from "@/components/ui/Gallery";

const labels = { open: "View larger image", close: "Close", previous: "Previous", next: "Next" };
const images = [
  { src: "/images/a.jpg", alt: "First photo" },
  { src: "/images/b.jpg", alt: "Second photo" },
];

describe("Gallery", () => {
  it("renders nothing without images", () => {
    const { container } = render(<Gallery images={[]} labels={labels} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("opens a lightbox, navigates with arrow keys and closes with Escape", async () => {
    const user = userEvent.setup();
    render(<Gallery images={images} labels={labels} />);
    const opener = screen.getByRole("button", { name: "View larger image: First photo" });
    await user.click(opener);

    const dialog = screen.getByRole("dialog", { name: "First photo" });
    expect(dialog).toBeInTheDocument();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("dialog", { name: "Second photo" })).toBeInTheDocument();
    await user.keyboard("{ArrowLeft}");
    expect(screen.getByRole("dialog", { name: "First photo" })).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(opener).toHaveFocus();
  });
});
