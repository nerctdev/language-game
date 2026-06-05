import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ChoiceGrid } from "../../components/Quiz/ChoiceGrid";

const choices = [
  { id: "food-1", text: "food" },
  { id: "other-1", text: "water" },
  { id: "other-2", text: "bread" },
  { id: "other-3", text: "fruit" },
];

describe("ChoiceGrid", () => {
  it("renders all 4 choices", () => {
    render(
      <ChoiceGrid
        choices={choices}
        correctId="food-1"
        selectedId={null}
        disabled={false}
        onSelect={vi.fn()}
      />,
    );
    const buttons = screen.getAllByRole("radio");
    expect(buttons).toHaveLength(4);
  });

  it("calls onSelect with choice id", async () => {
    const onSelect = vi.fn();
    render(
      <ChoiceGrid
        choices={choices}
        correctId="food-1"
        selectedId={null}
        disabled={false}
        onSelect={onSelect}
      />,
    );
    await userEvent.click(screen.getByRole("radio", { name: /water/ }));
    expect(onSelect).toHaveBeenCalledWith("other-1");
  });

  it("marks correct choice when selected", () => {
    render(
      <ChoiceGrid
        choices={choices}
        correctId="food-1"
        selectedId="food-1"
        disabled={false}
        onSelect={vi.fn()}
      />,
    );
    const correctBtn = screen.getByRole("radio", { name: /food/ });
    expect(correctBtn.className).toContain("choice-btn--correct");
  });

  it("disables buttons when disabled prop is true", () => {
    render(
      <ChoiceGrid
        choices={choices}
        correctId="food-1"
        selectedId="food-1"
        disabled={true}
        onSelect={vi.fn()}
      />,
    );
    const buttons = screen.getAllByRole("radio");
    buttons.forEach((btn) => {
      expect(btn).toBeDisabled();
    });
  });
});
