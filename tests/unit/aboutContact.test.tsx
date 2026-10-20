import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { MapCard } from "@/components/zone1/MapCard";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

describe("MapCard", () => {
  it("does not render an iframe until Load map is clicked", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <MapCard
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
