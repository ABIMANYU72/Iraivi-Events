import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { MapEmbed } from "@/components/sections/MapEmbed";
import { ValuesGrid } from "@/components/sections/ValuesGrid";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

describe("MapEmbed", () => {
  it("does not render an iframe until Load map is clicked", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <MapEmbed
        src="https://www.google.com/maps?q=x&output=embed"
        title="Map"
        buttonLabel="Load map"
        note="The map loads from Google when you click."
      />,
    );
    expect(container.querySelector("iframe")).toBeNull();
    expect(screen.getByText("The map loads from Google when you click.")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Load map" }));
    const iframe = container.querySelector("iframe");
    expect(iframe).not.toBeNull();
    expect(iframe).toHaveAttribute("title", "Map");
    expect(iframe?.getAttribute("src")).toContain("google.com/maps");
  });
});

describe("Team section (ValuesGrid with team data)", () => {
  it("is hidden when there are no team members", () => {
    const { container } = render(<ValuesGrid id="team-heading" heading="Our team" items={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("appears when members are added", () => {
    render(
      <ValuesGrid
        id="team-heading"
        heading="Our team"
        items={[{ title: "A Person", meta: "Coordinator", text: "Bio" }]}
      />,
    );
    expect(screen.getByRole("heading", { name: "Our team" })).toBeInTheDocument();
    expect(screen.getByText("Coordinator")).toBeInTheDocument();
  });
});
