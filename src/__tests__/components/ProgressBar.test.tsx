import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ProgressBar } from "../../components/Quiz/ProgressBar";

describe("ProgressBar", () => {
  it("shows current/total", () => {
    render(<ProgressBar current={3} total={15} />);
    expect(screen.getByText("3/15")).toBeInTheDocument();
  });

  it("has correct ARIA attributes", () => {
    render(<ProgressBar current={5} total={20} />);
    const bar = screen.getByRole("progressbar");
    expect(bar).toHaveAttribute("aria-valuenow", "5");
    expect(bar).toHaveAttribute("aria-valuemin", "0");
    expect(bar).toHaveAttribute("aria-valuemax", "20");
  });

  it("handles 0 total", () => {
    render(<ProgressBar current={0} total={0} />);
    expect(screen.getByText("0/0")).toBeInTheDocument();
  });
});
