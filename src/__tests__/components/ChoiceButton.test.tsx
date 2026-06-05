import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ChoiceButton } from "../../components/Quiz/ChoiceButton";

describe("ChoiceButton", () => {
  it("renders label text", () => {
    render(<ChoiceButton label="apple" />);
    expect(screen.getByRole("radio", { name: /apple/ })).toBeInTheDocument();
  });

  it("calls onClick when clicked", async () => {
    const onClick = vi.fn();
    render(<ChoiceButton label="apple" onClick={onClick} />);
    await userEvent.click(screen.getByRole("radio"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("shows correct state class", () => {
    render(<ChoiceButton label="apple" state="correct" />);
    expect(screen.getByRole("radio").className).toContain("choice-btn--correct");
  });

  it("shows wrong state class", () => {
    render(<ChoiceButton label="apple" state="wrong" />);
    expect(screen.getByRole("radio").className).toContain("choice-btn--wrong");
  });
});
