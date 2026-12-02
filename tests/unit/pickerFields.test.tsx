import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { addMonths, fromIso, monthGrid, toIso } from "@/components/forms/calendar";
import { DateField } from "@/components/forms/DateField";
import { SelectField } from "@/components/forms/SelectField";

const options = ["60th wedding", "80th wedding (Sathabhishekam)", "Wedding", "Other"];
const sent = () => new FormData(document.querySelector("form")!);

function renderSelect() {
  return render(
    <form>
      <SelectField
        id="type"
        name="eventType"
        label="Type of celebration"
        placeholder="Select"
        options={options}
      />
    </form>,
  );
}

describe("SelectField", () => {
  it("writes a clicked choice into the form's own field", async () => {
    const user = userEvent.setup();
    renderSelect();
    const box = screen.getByRole("combobox", { name: "Type of celebration: Select" });
    await user.click(box);
    expect(box).toHaveAttribute("aria-expanded", "true");
    await user.click(screen.getByRole("option", { name: /80th weddings*Sathabhishekam/ }));
    expect(sent().get("eventType")).toBe("80th wedding (Sathabhishekam)");
    expect(box).toHaveAttribute("aria-expanded", "false");
    expect(box).toHaveFocus();
  });

  it("works from the keyboard, and Escape leaves the choice alone", async () => {
    const user = userEvent.setup();
    renderSelect();
    await user.tab();
    await user.keyboard("{ArrowDown}{ArrowDown}{ArrowDown}{Enter}");
    expect(sent().get("eventType")).toBe("Wedding");
    await user.keyboard("{Enter}{End}{Escape}");
    expect(sent().get("eventType")).toBe("Wedding");
  });

  it("follows a form reset", async () => {
    const user = userEvent.setup();
    renderSelect();
    await user.selectOptions(screen.getByLabelText("Type of celebration"), "Other");
    expect(screen.getByRole("combobox")).toHaveTextContent("Other");
    document.querySelector("form")!.reset();
    expect(await screen.findByRole("combobox", { name: /: Select$/ })).toBeInTheDocument();
  });
});

describe("DateField", () => {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  function renderDate() {
    return render(
      <form>
        <DateField id="date" name="preferredDate" label="Preferred date" />
      </form>,
    );
  }

  it("picks a day with the keyboard and sends it as yyyy-mm-dd", async () => {
    const user = userEvent.setup();
    renderDate();
    const button = screen.getByRole("button", { name: "Preferred date: Choose a date" });
    await user.click(button);
    await user.keyboard("{PageDown}{Enter}");
    expect(sent().get("preferredDate")).toBe(toIso(addMonths(today, 1)));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(button).toHaveFocus();
  });

  it("never goes back before today, closes on Escape and can be cleared", async () => {
    const user = userEvent.setup();
    renderDate();
    await user.click(screen.getByRole("button", { name: /Preferred date/ }));
    expect(screen.getByRole("button", { name: "Previous month" })).toBeDisabled();
    await user.keyboard("{ArrowLeft}{Enter}");
    expect(sent().get("preferredDate")).toBe(toIso(today));
    await user.click(screen.getByRole("button", { name: /Preferred date/ }));
    await user.click(screen.getByRole("button", { name: "Clear" }));
    expect(sent().get("preferredDate")).toBe("");
    await user.click(screen.getByRole("button", { name: /Preferred date/ }));
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});

describe("calendar sums", () => {
  it("lays out weeks from Sunday and keeps month ends in their month", () => {
    const march = monthGrid(2027, 2);
    expect(march[0]![1]?.getDate()).toBe(1); // 1 March 2027 is a Monday
    expect(march.every((week) => week.length === 7)).toBe(true);
    expect(march.flat().filter(Boolean)).toHaveLength(31);
    expect(toIso(addMonths(fromIso("2027-01-31")!, 1))).toBe("2027-02-28");
  });
});
